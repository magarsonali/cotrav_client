import React, { ChangeEvent, Fragment, SetStateAction, useEffect, useState } from 'react';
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
    dropLocation2: string;
    dropLocation3: string;
    po_number_id: string;
    employee2: string;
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
    department: string;
    gender: string;
    id_proof_type: string;
    id_proof_no: string;
    people_email: string;
    designation_name: string;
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
    name: SetStateAction<string>;
    value: string;
    label: string;
}
interface PickupOption {
    name: string;
    id: SingleValue<codeOption>;
    value: string;
    label: string;
}
const AddTaxiBookings: React.FC = () => {
    useAuth();
    const navigate = useNavigate();
    const [numberOfEmployees, setNumberOfEmployees] = useState(1);
    const [numberOfEmployees2, setNumberOfEmployees2] = useState(1);
    const [numberOfEmployees3, setNumberOfEmployees3] = useState(1);
    const [loading, setLoading] = useState(false);
    const [loading2, setLoading2] = useState(false);
    // const [suggestedPackage, setSuggestedPackage] = useState<>('');
    const access_token = localStorage.getItem('spoc_access_token');
    const admin_id = localStorage.getItem('spoc_admin_id') || '';
    const spoc_admin_id = localStorage.getItem('spoc_admin_id') == '1';
    const subgroup_id = localStorage.getItem('spoc_subgroup_id');
    const group_id = localStorage.getItem('spoc_group_id');
    const user_type = localStorage.getItem('userRole');
    const [reqerrors, setReqErrors] = useState<Partial<InputState>>({});
    const currentRole = localStorage.getItem('currentRole');
    const [Modal1, setModal1] = useState(false);
    const [Modal2, setModal2] = useState(false);
    const [Modal3, setModal3] = useState(false);
    const [has_auth_level, setHasAuthLevel] = useState<boolean | null>(null);

    const [has_auth_level2, setHasAuthLevel_2] = useState<boolean | null>(null);
    const [has_assessment_codes, setHasAsessementCodes] = useState<boolean | null>(null);
    const has_project_code = localStorage.getItem(`${currentRole}_has_project_code`) || '';
    const storedThemeColor = localStorage.getItem(`${currentRole}_colors`);
    const defaultFont = 'Nunito, sans-serif';
    const font_family = localStorage.getItem(`${currentRole}_fontfamily`) || defaultFont;
    const [poNumbers, setPoNumbers] = useState<PONumber[]>([]);
    const [loadingPoNumbers, setLoadingPoNumbers] = useState<boolean>(false);

    if (storedThemeColor) {
        const themeColor = JSON.parse(storedThemeColor);
        document.documentElement.style.setProperty('--variable--body--maincolor', themeColor.Body["main color"]);
        // document.documentElement.style.setProperty('--variable--body--text2', themeColor.Body["textColor2"]);
        document.documentElement.style.setProperty('--variable--body--hovercolor', themeColor.Body["Hover-color"]);
        document.documentElement.style.setProperty('--variable--fontFamily', font_family);

        document.documentElement.style.setProperty('--variable--body--title--text', themeColor.Body['textColor']);
        document.documentElement.style.setProperty('--variable--body--hover--text', themeColor.Body['textColor2']);
    }
    useEffect(() => {
        if (currentRole) {
            const is_local = localStorage.getItem(`${currentRole}_is_local`) === '1';
            const has_auth_level = localStorage.getItem(`${currentRole}_has_auth_level`) === '1';
            const is_local_0 = localStorage.getItem(`${currentRole}_is_local`) === '0';
            const has_auth_level_2 = localStorage.getItem(`${currentRole}_has_auth_level`) === '0';
            const has_assessment_codes = localStorage.getItem(`${currentRole}_has_assessment_codes`) === '1';
            const is_outstation = localStorage.getItem(`${currentRole}_is_outstation`) === '1';
            const is_outstation_0 = localStorage.getItem(`${currentRole}_is_outstation_0`) === '0';
            const is_radio = localStorage.getItem(`${currentRole}_is_radio`) === '1';
            const is_radio_0 = localStorage.getItem(`${currentRole}_is_radio_0`) === '0';
            // console.log(is_radio_0);
            // const Spoc_Admin_id= localStorage.getItem('spoc_admin_id')=='1';
            // const access_token = localStorage.getItem(`${currentRole}_access_token`);
            // setAccess_Token(access_token);

            setHasAuthLevel(has_auth_level);
            // setIsLocal_0(is_local_0);
            setHasAuthLevel_2(has_auth_level_2);
            setHasAsessementCodes(has_assessment_codes);
        }
    }, [currentRole]); // The effect runs only when `currentRole` changes
    // console.log(access_token);
    // const has_auth_level = localStorage.getItem('has_auth_level') === '1';
    // const has_auth_level2 = localStorage.getItem('has_auth_level') === '0';

    const is_local = localStorage.getItem('spoc_is_local') === '1';
    const is_local_0 = localStorage.getItem('spoc_is_local') === '0';
    const is_outstation = localStorage.getItem('spoc_is_outstation') === '1';
    const is_outstation_0 = localStorage.getItem('spoc_is_outstation') == '0';
    const is_radio = localStorage.getItem('spoc_is_radio') == '1';
    const is_radio_0 = localStorage.getItem('spoc_is_radio') == '0';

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
        const value = localStorage.getItem('has_single_employee') == '0';
        setHasSingleEmployee(value !== null ? Number(value) : null);
    }, []);
    const [pickupLocation, setPickupLocation] = useState<string>('');
    // const [city, setCity] = useState<string>('');

    const handleSelect = (fieldName: keyof InputState, place: google.maps.places.PlaceResult | null) => {
        // console.log('handleSelect called with place:', place); // Check what place contains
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
        // console.log('Formatted Address:', formattedAddress); // Check the address value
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
    const [dropLocation2, setDropLocation2] = useState<string>('');
    // const [city, setCity] = useState<string>('');

    const handleSelect5 = (fieldName: keyof InputState, place: google.maps.places.PlaceResult | null) => {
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
        setSelectedPackage(selectedId);
        const selectedPackage = packages.find((pkg) => pkg.id === selectedId);

        // Set the package name if a valid package is selected
        setselectedpackagename1(selectedPackage ? selectedPackage.package_name : '');
        setInputValues((prevValues) => ({
            ...prevValues,
            selectedPackage: selectedId,
        }));

        if (reqerrors.selectedPackage) {
            setReqErrors((prevErrors) => ({
                ...prevErrors,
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
        numberOfDays: '',
        assessment_code: '',
        po_number_id: '',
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
        dropLocation2: '',
        selectReason: '',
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
        selectReason2: '',
        selectReason3: '',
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
    const [employeeOptions, setEmployeeOptions] = useState<number>(1);
    const [employeeOptions2, setEmployeeOptions2] = useState<number>(1);
    const [employeeOptions3, setEmployeeOptions3] = useState<number[]>([1]);
    // console.log('emplen',employee.length);
    const validateForm = (event: any) => {
        event.preventDefault();
        let valid = true;
        const newErrors: Partial<InputState> = {};

        // Static validation
        if (!inputValues.pickupCity) { newErrors.pickupCity = 'Select Pickup City'; valid = false; }
        if (!inputValues.taxiType) { newErrors.taxiType = 'Select Taxi Type'; valid = false; }
        if (!inputValues.pickupLocation) {
            newErrors.pickupLocation = 'Enter Pickup Location';
            valid = false;
        }
        if (spoc_admin_id) {
            if (!inputValues.dropLocation2) { newErrors.dropLocation2 = 'Enter Drop location'; valid = false; }
        }
        if (!inputValues.pickupDateTime) {
            newErrors.pickupDateTime = 'Enter Pickup Date';
            valid = false;
        }
        if (has_assessment_codes) {
            if (!inputValues.assessment_city) { newErrors.assessment_city = 'Select Assessment City'; valid = false; }
            if (!inputValues.assessment_code) { newErrors.assessment_code = 'Select Assessment Code'; valid = false; }
        } else if (has_project_code == '1') {
            if (!inputValues.assessment_code) {
                newErrors.assessment_code = 'Select Project Code'; valid = false;
            }
        } else {
            if (!inputValues.assessment_code) {
                newErrors.assessment_code = 'Enter  Project Code'; valid = false;
            }
        }
        if (admin_id === '89') {
            if (!inputValues.po_number_id) {
                newErrors.po_number_id = 'Select PO Number';
                valid = false;
            }
        }

        if (spoc_admin_id) {
            if (!inputValues.selectReason) { newErrors.selectReason = 'Select Booking Reason'; valid = false; }
        }

        if (!inputValues.selectedPackage) { newErrors.selectedPackage = 'Select Package'; valid = false; }
        if (admin_id == '13') {
            if (!inputValues.bookingReason) { newErrors.bookingReason = 'Enter Remark'; valid = false; }

        } else {
            if (!inputValues.bookingReason) { newErrors.bookingReason = 'Enter Booking Reason'; valid = false; }
        }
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
                // if (employee && (!employee.people_contact || employee.people_contact.trim() === '')) {
                //     newErrors[contactKey] = `Enter Contact Number ${i + 1}`;
                //     valid = false;
                // } else if (employee && employee.people_contact && !/^\d{10}$/.test(employee.people_contact.trim())) {
                //     newErrors[contactKey] = `Contact Number ${i + 1} must be exactly 10 digits`;
                //     valid = false;
                // }
            }
        }

        setReqErrors(newErrors);
        if (Object.keys(newErrors).length === 0) {
            const PickcupLocationElement = document.getElementById('PickupLocation1') as HTMLInputElement;
            const Pickup = PickcupLocationElement.value;
            const DropLocationElement = document.getElementById('dropLocation2') as HTMLInputElement;
            const Drop = DropLocationElement.value;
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

            setModal1(true)
        }
        return Object.keys(newErrors).length === 0;

    };

    const validateForm2 = (event: any) => {
        event.preventDefault();
        let valid = true;
        const newErrors: Partial<InputState> = {};

        // Static validation
        if (!inputValues.pickupCity2) { newErrors.pickupCity2 = 'Select Pickup City'; valid = false; }
        if (!inputValues.taxiType2) { newErrors.taxiType2 = 'Select Taxi Type'; valid = false; }
        if (!inputValues.dropLocation) { newErrors.dropLocation = 'Enter Drop Location'; valid = false; }
        if (!inputValues.numberOfDays2) { newErrors.numberOfDays2 = 'Enter The Days'; valid = false; }
        if (spoc_admin_id) {
            if (!inputValues.selectReason2) { newErrors.selectReason2 = 'Select Booking Reason '; valid = false; }
        }
        if (spoc_admin_id) {
            if (!inputValues.ExtraDriver) { newErrors.ExtraDriver = 'Select This '; valid = false; }
        }
        if (!inputValues.pickupLocation2) {
            newErrors.pickupLocation2 = 'Enter Pickup Location ';
            valid = false;
        }
        if (!inputValues.pickupDateTime2) { newErrors.pickupDateTime2 = 'Enter Pickup Date'; valid = false; }
        if (has_assessment_codes) {
            if (!inputValues.assessment_city2) { newErrors.assessment_city2 = 'Select Assessment City'; valid = false; }
            if (!inputValues.assessment_code2) { newErrors.assessment_code2 = 'Select Assessment Code'; valid = false; }
        } else if (has_project_code == '1') {
            if (!inputValues.assessment_code2) {
                newErrors.assessment_code2 = 'Select the Project Code'; valid = false;
            }
        } else {
            if (!inputValues.assessment_code2) {
                newErrors.assessment_code2 = 'Enter  Project Code'; valid = false;
            }
        }
        if (!inputValues.selectedPackage2) { newErrors.selectedPackage2 = 'Select Package'; valid = false; }
        if (admin_id == '13') {
            if (!inputValues.bookingReason2) { newErrors.bookingReason2 = 'Enter Remark'; valid = false }
        } else {
            if (!inputValues.bookingReason2) { newErrors.bookingReason2 = 'Enter Booking Reason'; valid = false; }
        }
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

            }
        }

        setReqErrors(newErrors);
        console.log(reqerrors)
        if (Object.keys(newErrors).length === 0) {
            const PickcupLocationElement = document.getElementById('PickupLocation2') as HTMLInputElement;
            const Pickup = PickcupLocationElement.value;
            // console.log(Pickup);
            const DropLocationElement = document.getElementById('droplocation1') as HTMLInputElement;
            const Drop = DropLocationElement.value;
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

            setModal2(true)
        }
        return Object.keys(newErrors).length === 0;
    };
    const validateForm3 = (e: any) => {
        e.preventDefault();
        let valid = true;
        const newErrors: Partial<InputState> = {};

        // Static validation
        if (!inputValues.pickupCity3) { newErrors.pickupCity3 = 'Select Pickup City'; valid = false; }

        if (!inputValues.dropLocation3) { newErrors.dropLocation3 = 'Select Drop City'; valid = false; }
        if (!inputValues.pickupLocation3) {
            newErrors.pickupLocation3 = 'Pickup Location is required';
            valid = false;
        }
        if (admin_id == '13') {
            if (!inputValues.bookingReason3) { newErrors.bookingReason3 = 'Enter Remark'; valid = false; }
        } else {
            if (!inputValues.bookingReason3) { newErrors.bookingReason3 = 'Enter Booking Reason'; valid = false; }
        }
        if (!inputValues.pickupDateTime3) { newErrors.pickupDateTime3 = 'Enter Pickup Date'; valid = false; }
        if (has_assessment_codes) {
            if (!inputValues.assessment_city3) { newErrors.assessment_city3 = 'Select Assessment City'; valid = false; }
            if (!inputValues.assessment_code3) { newErrors.assessment_code3 = 'Select Assessment Code'; valid = false; }
        }
        if (spoc_admin_id) {
            if (!inputValues.selectReason3) { newErrors.selectReason3 = 'Select Booking Reason '; valid = false; }
        }
        if (!has_assessment_codes) {
            if (!inputValues.assessment_code3) {
                newErrors.assessment_code3 = 'Enter the Project Code'; valid = false;
            }
        }

        // Dynamic employee validation
        if (hasSingleEmployee === 0) {
            for (let i = 0; i < numberOfEmployees3; i++) {
                const employee = employeeDetails3[i] as Employee;

                const employeeKey3 = `employee${i + 1}` as keyof InputState;
                const contactKey3 = `contact_number${i + 1}` as keyof InputState;

                if (!employee || !employee.people_name) {
                    newErrors[employeeKey3] = `Select Employee ${i + 1}`;
                    valid = false;
                }
                // if (employee && (!employee.people_contact || employee.people_contact.trim() === '')) {
                //     newErrors[contactKey3] = `Enter Contact Number ${i + 1}`;
                //     valid = false;
                // } else if (employee && employee.people_contact && !/^\d{10}$/.test(employee.people_contact.trim())) {
                //     newErrors[contactKey3] = `Contact Number ${i + 1} must be exactly 10 digits`;
                //     valid = false;
                // }
            }
        }

        setReqErrors(newErrors);
        if (Object.keys(newErrors).length === 0) {
            const PickcupLocationElement = document.getElementById('PickupLocation3') as HTMLInputElement;
            const Pickup = PickcupLocationElement.value;
            // console.log(Pickup);
            const DropLocationElement = document.getElementById('droplocation2') as HTMLInputElement;
            const Drop = DropLocationElement.value;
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

            setModal3(true)
        }
        return Object.keys(newErrors).length === 0;
    };
    const [buttonDisabled, setButtonDisabled] = useState(false); // State to manage button disabled state
    const handleSubmit = async () => {
        // console.log('hello');
        // event.preventDefault();
        // if (!validateForm(employeeDetails)) return;

        try {
            setButtonDisabled(true); // Disable the button
            if (hasSingleEmployee === 0) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const PickcupLocationElement = document.getElementById('PickupLocation1') as HTMLInputElement;
                    const Pickup = PickcupLocationElement.value;
                    const DropLocationElement = document.getElementById('dropLocation2') as HTMLInputElement;
                    const Drop = DropLocationElement.value;

                    // console.log(Pickup);
                    const tour_type = '1';
                    const days = '0';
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
                    formData.append('tour_type', tour_type);
                    formData.append('days', days);
                    formData.append('city_id', inputValues.pickupCity);
                    formData.append('taxi_type_id', inputValues.taxiType);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('suggested_package', suggestedPackage.toString());
                    formData.append('expected_hrs', inputValues.expectedHoursUsage);
                    formData.append('expected_kms', inputValues.expectedKmsUsage);
                    // formData.append('booking_type', inputValues.taxiType);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('booking_type', inputValues.selectReason);
                    formData.append('pickup_location', Pickup);
                    formData.append('drop_location', Drop);
                    formData.append('rate_id', selectedPackage);
                    formData.append('pickup_datetime', inputValues.pickupDateTime);
                    formData.append('no_of_seats', numberOfEmployees.toString());
                    formData.append('send_sms', send_sms);
                    formData.append('send_email', send_email);
                    formData.append('is_cotrav_taxivaxi', is_cotrav_taxivaxi);
                    formData.append('po_number_id', inputValues.po_number_id);


                    employeeDetails.forEach((emp, index) => {
                        if (emp) {
                            formData.append(`employee_id_${index + 1}`, (emp as Employee).id); // Assuming people_cid is the id
                            formData.append(`employee_name_${index + 1}`, (emp as Employee).people_name);
                            formData.append(`employee_contact_${index + 1}`, (emp as Employee).people_contact);
                        }
                    });
                    formData.forEach((val, key) => {
                        // console.log(key + " : " + val);
                    });
                    console.log(formData.toString());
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
                        const response = await fetch(`${API_BASE_URL}/taxis/addBooking`, {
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
                            // console.log

                            navigate('/Spoc/Taxi', { state: { message } });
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
                                navigate('/Spoc/Taxi');
                            }
                        }
                    }
                }
            } else if (access_token && admin_id && subgroup_id && group_id && user_type && hasSingleEmployee === 1) {
                const PickcupLocationElement = document.getElementById('PickupLocation1') as HTMLInputElement;
                const Pickup = PickcupLocationElement.value;
                const DropLocationElement = document.getElementById('dropLocation2') as HTMLInputElement;
                const Drop = DropLocationElement.value;


                const tour_type = '1';
                const days = '0';
                const send_sms = '1';
                const send_email = '1';
                // const user_type  ='userRole';
                const hasSingleEmployee = '1';
                const user_type = 'Spoc (online)';
                const is_cotrav_taxivaxi = '1';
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
                // formData.append('booking_type', inputValues.taxiType);
                formData.append('reason_booking', inputValues.bookingReason);
                formData.append('pickup_location', Pickup);
                formData.append('drop_location', Drop);
                formData.append('booking_type', inputValues.selectReason);
                formData.append('pickup_datetime', inputValues.pickupDateTime);
                formData.append('employee_id_1', '');
                formData.append('send_sms', send_sms);
                formData.append('send_email', send_email);
                formData.append('is_cotrav_taxivaxi', is_cotrav_taxivaxi);
                formData.append('po_number_id', inputValues.po_number_id);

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
                    const response = await fetch(`${API_BASE_URL}/taxis/addBooking`, {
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

                        navigate('/Spoc/Taxi', { state: { message } });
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
                            navigate('/Spoc/Taxi');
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
            if (hasSingleEmployee === 0) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const PickcupLocationElement = document.getElementById('PickupLocation2') as HTMLInputElement;
                    const Pickup = PickcupLocationElement.value;
                    // console.log(Pickup);
                    const DropLocationElement = document.getElementById('droplocation1') as HTMLInputElement;
                    const Drop = DropLocationElement.value;

                    // console.log(Drop);
                    const tour_type = '2';
                    const send_sms = '1';
                    const send_email = '1';
                    const user_type = 'Spoc (online)';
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
                    // formData.append('booking_type', inputValues.taxiType2);
                    formData.append('reason_booking', inputValues.bookingReason2);
                    formData.append('pickup_location', Pickup);
                    formData.append('drop_location', Drop);
                    formData.append('booking_type', inputValues.selectReason2);
                    formData.append('is_extra_driver_needed', inputValues.ExtraDriver);
                    formData.append('rate_id', selectedPackage2);
                    formData.append('pickup_datetime', inputValues.pickupDateTime2);
                    formData.append('send_sms', send_sms);
                    formData.append('send_email', send_email);
                    formData.append('no_of_seats', numberOfEmployees2.toString());
                    formData.append('is_cotrav_taxivaxi', is_cotrav_taxivaxi);
                    formData.append('po_number_id', inputValues.po_number_id);

                    employeeDetails2.forEach((emp, index) => {
                        if (emp) {
                            formData.append(`employee_id_${index + 1}`, (emp as Employee).id); // Assuming people_cid is the id
                            formData.append(`employee_name_${index + 1}`, (emp as Employee).people_name);
                            formData.append(`employee_contact_${index + 1}`, (emp as Employee).people_contact);
                        }
                    });
                    // formData.forEach( (val, key) =>{
                    //     console.log(key + " : " + val);
                    // })
                    // console.log(formData.toString());
                    // console.log(formData.toString());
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

                    // console.log('Form Data:', formData.toString());
                    if (confirmation.isConfirmed) {
                        setLoading(true);
                        const response = await fetch(`${API_BASE_URL}/taxis/addBooking`, {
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

                            navigate('/Spoc/Taxi', { state: { message } });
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
                                navigate('/Spoc/Taxi');
                            }
                        }
                    }
                }
            } else if (access_token && admin_id && subgroup_id && group_id && user_type && hasSingleEmployee === 1) {
                const PickcupLocationElement = document.getElementById('PickupLocation2') as HTMLInputElement;
                const Pickup = PickcupLocationElement.value;
                console.log(Pickup);
                const DropLocationElement = document.getElementById('droplocation1') as HTMLInputElement;
                const Drop = DropLocationElement.value;

                const tour_type = '2';

                // const user_type  ='userRole';
                const send_sms = '1';
                const send_email = '1';
                const user_type = 'Spoc (online)';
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
                formData.append('booking_type', inputValues.taxiType2);
                formData.append('reason_booking', inputValues.bookingReason2);
                formData.append('pickup_location', Pickup);
                formData.append('booking_type', inputValues.selectReason2);
                formData.append('is_extra_driver_needed', inputValues.ExtraDriver);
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
                    const response = await fetch(`${API_BASE_URL}/taxis/addBooking`, {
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

                        navigate('/Spoc/Taxi', { state: { message } });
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
                            navigate('/Spoc/Taxi');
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
            if (hasSingleEmployee === 0) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const PickcupLocationElement = document.getElementById('PickupLocation3') as HTMLInputElement;
                    const Pickup = PickcupLocationElement.value;
                    // console.log(Pickup);
                    const DropLocationElement = document.getElementById('droplocation2') as HTMLInputElement;
                    const Drop = DropLocationElement.value;


                    // console.log(Pickup);
                    const tour_type = '0';
                    const send_sms = '1';
                    const send_email = '1';
                    const days = '0';
                    const is_cotrav_taxivaxi = '1';
                    const user_type = 'Spoc (online)';
                    const formData = new URLSearchParams();
                    formData.append('has_single_employee', hasSingleEmployee.toString());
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
                    formData.append('is_cotrav_taxivaxi', is_cotrav_taxivaxi);
                    formData.append('po_number_id', inputValues.po_number_id);

                    employeeDetails3.forEach((emp, index) => {
                        if (emp) {
                            formData.append(`employee_id_${index + 1}`, (emp as Employee).id); // Assuming people_cid is the id
                            formData.append(`employee_name_${index + 1}`, (emp as Employee).people_name);
                            formData.append(`employee_contact_${index + 1}`, (emp as Employee).people_contact);
                        }
                    });
                    // console.log(formData.toString());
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
                    formData.forEach((val, key) => {
                        // console.log(key + " : " + val);
                    });
                    // console.log('Form Data:', formData.toString());
                    if (confirmation.isConfirmed) {
                        setLoading(true);
                        const response = await fetch(`${API_BASE_URL}/taxis/addBooking`, {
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

                            navigate('/Spoc/Taxi', { state: { message } });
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
                                navigate('/Spoc/Taxi');
                            }
                        }
                    }
                }
            } else if (access_token && admin_id && subgroup_id && group_id && user_type && hasSingleEmployee === 1) {
                const PickcupLocationElement = document.getElementById('PickupLocation3') as HTMLInputElement;
                const Pickup = PickcupLocationElement.value;
                // console.log(Pickup);
                const DropLocationElement = document.getElementById('droplocation2') as HTMLInputElement;
                const Drop = DropLocationElement.value;
                const tour_type = '0';
                const send_sms = '1';
                const send_email = '1';
                const days = '0';
                const is_cotrav_taxivaxi = '1';
                const user_type = 'Spoc (online)';
                const formData = new URLSearchParams();
                formData.append('has_single_employee', hasSingleEmployee.toString());
                formData.append('access_token', access_token);
                formData.append('days', days);
                formData.append('admin_id', admin_id);
                formData.append('user', user_type);
                formData.append('group_id', group_id);
                formData.append('subgroup_id', subgroup_id);
                formData.append('tour_type', tour_type);
                formData.append('city_id', inputValues.pickupCity3);

                formData.append('ass_code', inputValues.assessment_code3);
                formData.append('assessment_city', inputValues.assessment_city3);

                formData.append('reason_booking', inputValues.bookingReason3);
                formData.append('drop_location', Drop);
                formData.append('pickup_location', Pickup);
                formData.append('booking_type', inputValues.selectReason3);
                formData.append('pickup_datetime', inputValues.pickupDateTime3);
                formData.append('send_sms', send_sms);
                formData.append('send_email', send_email);
                formData.append('no_of_seats', numberOfEmployees3.toString());
                formData.append('po_number_id', inputValues.po_number_id);

                formData.append('employee_id_1', '');
                formData.append('employee_contact_1', '');
                formData.append('send_sms', send_sms);
                formData.append('send_email', send_email);
                formData.append('is_cotrav_taxivaxi', is_cotrav_taxivaxi);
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
                    const response = await fetch(`${API_BASE_URL}/taxis/addBooking`, {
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

                        navigate('/Spoc/Taxi', { state: { message } });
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
                            navigate('/Spoc/Taxi');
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






    const [employeeDetails2, setEmployeeDetails2] = useState<Array<Employee | {} | null>>([]);
    const [selectedEmployees2, setSelectedEmployees2] = useState<Set<string>>(new Set());
    const [previousSelections2, setPreviousSelections2] = useState<Array<string | null>>([]);
    const [errorMessage2, setErrorMessage2] = useState<string | null>(null);

    const handleNumberOfEmployeesChange2 = (value: any) => {
        const num = parseInt(value, 10);
        setNumberOfEmployees2(num);

        setEmployeeDetails2((prevDetails) => Array.from({ length: num }, (_, index) => prevDetails[index] || {}));

        setPreviousSelections2((prevSelections) => Array.from({ length: num }, (_, index) => prevSelections[index] || null));

        setReqErrors({});
        setSelectedEmployees2((prevSelected) => {
            const updatedSelected = new Set(Array.from(prevSelected).filter((_, index) => index < num));
            return updatedSelected;
        });
    };

    const handleEvent2 = (employeeIndex: number, people_name: string | null) => {
        const selectedEmployee2 = employee.find((emp) => emp.people_name === people_name) || null;

        setEmployeeDetails2((prevDetails) => {
            const updatedDetails = [...prevDetails];
            if (selectedEmployee2) {
                // Merge selected employee details
                updatedDetails[employeeIndex] = {
                    ...updatedDetails[employeeIndex],
                    ...selectedEmployee2,
                };
            } else {
                // Clear the entry when the value is null
                updatedDetails[employeeIndex] = null;
            }
            return updatedDetails;
        });

        setSelectedEmployees2((prevSelected) => {
            const updatedSelected = new Set(prevSelected);
            const previousSelection = previousSelections2[employeeIndex];

            if (previousSelection) {
                updatedSelected.delete(previousSelection);
            }

            if (people_name) {
                updatedSelected.add(people_name);
            }

            return updatedSelected;
        });

        setPreviousSelections2((prevSelections) => {
            const updatedSelections = [...prevSelections];
            updatedSelections[employeeIndex] = people_name; // Allow `null` to clear the selection
            return updatedSelections;
        });
    };




    const handleChange2 = (index: number, field: string, value: string) => {
        setEmployeeDetails2((prevDetails) => {
            const updatedDetails = [...prevDetails];
            const currentDetail = updatedDetails[index] || {};

            updatedDetails[index] = {
                ...currentDetail,
                [field]: value,
            };

            return updatedDetails;
        });
    };

    const [employeeDetails3, setEmployeeDetails3] = useState<Array<Employee | {} | null>>([]);
    const [selectedEmployees3, setSelectedEmployees3] = useState<Set<string>>(new Set());
    const [previousSelections3, setPreviousSelections3] = useState<Array<string | null>>([]);
    const [errorMessage3, setErrorMessage3] = useState<string | null>(null);
    const handleNumberOfEmployeesChange3 = (value: any) => {
        const num = parseInt(value, 10);
        setNumberOfEmployees3(num);
        setEmployeeDetails3((prevDetails) => {
            const updatedDetails = new Array(num).fill({}).map((_, index) => prevDetails[index] || {});
            setPreviousSelections3((prevSelections) => new Array(num).fill(null).map((_, index) => prevSelections[index] || null));
            return updatedDetails;
        });
        setReqErrors({});
        setSelectedEmployees3((prevSelected) => {
            const updatedSelected = new Set(Array.from(prevSelected).filter((name, index) => index < num));
            return updatedSelected;
        });
    };

    const handleEvent3 = (employeeIndex: number, people_name: string | null) => {
        const selectedEmployee3 = employee.find((emp) => emp.people_name === people_name) || null;

        setEmployeeDetails3((prevDetails) => {
            const updatedDetails = [...prevDetails];
            if (selectedEmployee3) {
                // Merge selected employee details
                updatedDetails[employeeIndex] = {
                    ...updatedDetails[employeeIndex],
                    ...selectedEmployee3,
                };
            } else {
                // Clear the entry when the value is null
                updatedDetails[employeeIndex] = null;
            }
            return updatedDetails;
        });

        setSelectedEmployees3((prevSelected) => {
            const updatedSelected = new Set(prevSelected);
            const previousSelection = previousSelections3[employeeIndex];

            if (previousSelection) {
                updatedSelected.delete(previousSelection);
            }

            if (people_name) {
                updatedSelected.add(people_name);
            }

            return updatedSelected;
        });

        setPreviousSelections3((prevSelections) => {
            const updatedSelections = [...prevSelections];
            updatedSelections[employeeIndex] = people_name; // Allow `null` to clear the selection
            return updatedSelections;
        });
    };



    const handleChange3 = (index: number, field: string, value: string) => {
        setEmployeeDetails3((prevDetails) => {
            const updatedDetails = [...prevDetails];
            updatedDetails[index] = {
                ...updatedDetails[index],
                [field]: value,
            };
            return updatedDetails;
        });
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
                taxiType: '',  // Reset taxiType when city changes
                selectedPackage: ''  // Reset package when city changes
            });
            setpickupcity1(selectedOption ? selectedOption.label : '');
            setSelectedTaxiName('');  // Clear taxi name display
            setselectedpackagename1('');  // Clear package name display
            setPackage([]);  // Clear package options
        } else {
            setInputValues({
                ...inputValues,
                pickupCity: '',
                taxiType: '',
                selectedPackage: ''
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
                taxiType: '',  // Clear taxiType error
                selectedPackage: ''  // Clear package error
            }));
        }
    };

    const handlePickupChange1 = (selectedOption: SingleValue<codeOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({
                ...inputValues,
                pickupCity2: selectedOption.value,
                taxiType2: '',  // Reset taxiType2 when city changes
                selectedPackage2: ''  // Reset package2 when city changes
            });
            setpickupcity2(selectedOption ? selectedOption.label : '');
            setSelectedTaxiName1('');  // Clear taxi name display
            // Add similar reset for package name display if exists
            setPackage2([]);  // Clear package2 options
        } else {
            setInputValues({
                ...inputValues,
                pickupCity2: '',
                taxiType2: '',
                selectedPackage2: ''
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
                taxiType2: '',  // Clear taxiType2 error
                selectedPackage2: ''  // Clear package2 error
            }));
        }
    };

    const handlePickupChange3 = (selectedOption: SingleValue<codeOption>, fieldName: string) => {
        if (selectedOption) {
            setInputValues({
                ...inputValues,
                pickupCity3: selectedOption.value,
                taxiType3: '',  // Reset taxiType3 when city changes
                selectedPackage3: ''  // Reset package3 when city changes
            });
            setpickupcity3(selectedOption ? selectedOption.label : '');
            // Add similar resets for taxi name and package if exists
        } else {
            setInputValues({
                ...inputValues,
                pickupCity3: '',
                taxiType3: '',
                selectedPackage3: ''
            });
            setpickupcity3('');
        }
        if (selectedOption) {
            clearErrors(fieldName);
            setReqErrors((prevErrors) => ({
                ...prevErrors,
                [fieldName]: '',
                taxiType3: '',  // Clear taxiType3 error
                selectedPackage3: ''  // Clear package3 error
            }));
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

                let apiEndpoint = '';

                // Check if spoc_admin_id is '1'
                if (admin_id === '1') {
                    apiEndpoint = `${API_BASE_URL}/taxiTcsEmployeeBySpoc`;
                } else {
                    apiEndpoint = `${API_BASE_URL}/employeeBySpoc`;
                }

                // console.log('Fetching API Endpoint:', apiEndpoint);

                const response = await fetch(apiEndpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const data = await response.json();
                // console.log('API Response:', data);

                // Check if response is valid and contains the data you need
                if (data.response?.People) {
                    setEmployee(data.response.People);
                } else {
                    console.error('Unexpected API response:', data);
                }
            }
        } catch (error) {
            console.error('Error fetching employee data:', error);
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

                const response = await fetch(`${API_BASE_URL}/getAllCodes`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });
                const data = await response.json();
                // console.log(data);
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
                // console.log(formData.toString());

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
        // console.log(`Updating ${name} to ${value}`); // Debugging log
        setInputValues((prevValues) => ({ ...prevValues, [fieldName]: value }));
        if (fieldName === 'taxiType') {
            setEmployeeDetails([1]);

            const selectedTaxi = taxiType.find((taxi) => taxi.id === value);
            setSelectedTaxiName(selectedTaxi ? selectedTaxi.name : '');

            if (value === '2') {
                // const employeeCount = employee.length;
                // console.log('empc',employeeCount);
                const limitedOptions = Math.min(employee.length, 6);
                setEmployeeOptions(limitedOptions);
                // setEmployeeOptions([1, 2, 3, 4, 5, 6]);
            } else {
                // const employeeCount = 4;
                // const limitedOptions = employeeOptions.slice(0, Math.min(employee.length, employeeCount));
                const limitedOptions = Math.min(employee.length, 4);
                setEmployeeOptions(limitedOptions);
                // setEmployeeOptions([1, 2, 3, 4]);
            }
        }
        if (fieldName === 'taxiType2') {
            const selectedTaxi = taxiType.find((taxi) => taxi.id === value);
            setSelectedTaxiName1(selectedTaxi ? selectedTaxi.name : '');
            if (value === '2') {
                const limitedOptions = Math.min(employee.length, 6);
                setEmployeeOptions2(limitedOptions);
            } else {
                const limitedOptions = Math.min(employee.length, 4);
                setEmployeeOptions2(limitedOptions);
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
        setReqErrors({
            ...reqerrors,
            [fieldName]: '',
        });

        // Fetch data when pickupCity or taxiType changes
        try {
            if (fieldName === 'pickupCity' || fieldName === 'taxiType') {
                const newPickupCity = fieldName === 'pickupCity' ? value : inputValues.pickupCity;
                const newTaxiType = fieldName === 'taxiType' ? value : inputValues.taxiType;

                if (newPickupCity && newTaxiType) {
                    if (access_token && admin_id) {
                        const user_type = 'Spoc (online)';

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
                            // console.log(data2);

                            const data3 = data2[0].package_name;
                            // console.log(dara);
                            setSuggestedPackage(data3);
                            // console.log(data3);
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
                        // console.error('Access token is not defined');
                    }
                }
            }
        } catch (error) {
            // console.error('Error fetching:', error);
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

                        // console.log(formData.toString());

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
                        // console.error('Access token is not defined');
                    }
                } else {
                    // console.log('Please select both pickupCity2 and taxiType2');
                    // Handle case where one or both fields are not selected
                }
            }
        } catch (error) {
            // console.error('Error fetching:', error);
        }
    };
    const optionsArray = Array.from({ length: employeeOptions }, (_, i) => i + 1);
    const optionsArray2 = Array.from({ length: employeeOptions2 }, (_, i) => i + 1);
    const getCurrentDateTime = () => {
        return new Date().toISOString(); // Assuming you want the current date and time in ISO format
    };


    const onDateChange = (dates: any, dateStr: any, instance: any, field: any) => {
        if (dates.length) {
            const date = dates[0];
            const now = new Date();

            // Calculate the time 6 hours from now
            const sixHoursLater = new Date(now.getTime() + 6 * 60 * 60 * 1000);

            // Check if 6 hours from now crosses midnight
            const crossesMidnight = sixHoursLater.getDate() !== now.getDate();

            // If it crosses midnight, disable the current date
            if (crossesMidnight) {
                const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                if (date.getTime() === today.getTime()) {
                    // If the selected date is today, prevent it
                    instance.clear(); // Clear the date selection
                    alert("You cannot select today's date as the time exceeds midnight.");
                    return;
                }
            }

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
            handleInputChange('pickupDateTime', formattedDate);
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
    const onDateChange2 = (dates: any, dateStr: any, instance: any, field: any) => {
        if (dates.length) {
            const date = dates[0];
            const now = new Date();

            // Calculate the time 6 hours from now
            const sixHoursLater = new Date(now.getTime() + 6 * 60 * 60 * 1000);

            // Check if 6 hours from now crosses midnight
            const crossesMidnight = sixHoursLater.getDate() !== now.getDate();

            // If it crosses midnight, disable the current date
            if (crossesMidnight) {
                const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                if (date.getTime() === today.getTime()) {
                    // If the selected date is today, prevent it
                    instance.clear(); // Clear the date selection
                    alert("You cannot select today's date as the time exceeds midnight.");
                    return;
                }
            }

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

            // Calculate the time 6 hours from now
            const sixHoursLater = new Date(now.getTime() + 6 * 60 * 60 * 1000);

            // Check if 6 hours from now crosses midnight
            const crossesMidnight = sixHoursLater.getDate() !== now.getDate();

            // If it crosses midnight, disable the current date
            if (crossesMidnight) {
                const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
                if (date.getTime() === today.getTime()) {
                    // If the selected date is today, prevent it
                    instance.clear(); // Clear the date selection
                    alert("You cannot select today's date as the time exceeds midnight.");
                    return;
                }
            }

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
    const customStyles = {
        option: (provided: any, state: any) => ({
            ...provided,
            fontSize: '10px', // Adjust font size
            padding: '10px',  // Optional: Adjust padding
            backgroundColor: state.isFocused ? '#f0f0f0' : 'white', // Highlight on hover
            color: state.isFocused ? '#333' : '#000',               // Change text color
            cursor: 'pointer',
        }),
    };
    const handleClear = () => {
        setModal1(false);
        setModal2(false);
        setModal3(false);
    }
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
    //    console.log(pick)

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
                            <div className="testste flex min-h-screen items-start justify-center px-4" style={{ width: "50%", margin: "auto" }}>
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel
                                        as="div"
                                        className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark"
                                    >
                                        <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                            <div className="text-sm font-bold">Preview Booking Details</div>
                                            <button
                                                type="button"
                                                className="text-white-dark hover:text-dark"
                                                style={{ color: 'red' }}
                                                onClick={() => { handleClear() }}
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-4">
                                            <>
                                                <div className='mb-2 flex justify-center'>
                                                    <span style={{ fontSize: '12px', color: "green" }}>Please review the booking details before proceeding</span>
                                                </div>
                                                <table>
                                                    <tbody>
                                                        {spoc_admin_id && (
                                                            <tr>
                                                                <td className='mb-2 mr-2 preview text-xs title'> Select Booking Reason </td>
                                                                <td className='mb-2 mr-2 preview text-xs'>{inputValues.selectReason}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Pickup city</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{Pickupcity1}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Taxi Type </td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{selectedTaxiName}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Pickup Location</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.pickupLocation}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Drop Location</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.dropLocation2 || "NA"}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Pickup Date-Time</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{formatDatePreivew(inputValues.pickupDateTime)}</td>
                                                        </tr>
                                                        {spoc_admin_id && (
                                                            <>
                                                                <tr>
                                                                    <td className='mb-2 mr-2 preview text-xs title'>Suggested Package</td>
                                                                    <td className='mb-2 mr-2 preview text-xs'>{suggestedPackage}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className='mb-2 mr-2 preview text-xs title'> Expected kms Usage</td>
                                                                    <td className='mb-2 mr-2 preview text-xs'>{inputValues.expectedKmsUsage}</td>
                                                                </tr>
                                                                <tr>
                                                                    <td className='mb-2 mr-2 preview text-xs title'>Expected Hours Usage</td>
                                                                    <td className='mb-2 mr-2 preview text-xs'>{inputValues.expectedHoursUsage}</td>
                                                                </tr>
                                                            </>
                                                        )}
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Selected Package</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{selectedpackagename1}</td>
                                                        </tr>
                                                        {has_assessment_codes ? (
                                                            <><tr>
                                                                <td className='mb-2 mr-2 preview text-xs title'>Assessment City</td>
                                                                <td className='mb-2 mr-2 preview text-xs'>{inputValues.assessment_city}</td>
                                                            </tr><tr>
                                                                    <td className='mb-2 mr-2 preview text-xs title'>Assessment Code</td>
                                                                    <td className='mb-2 mr-2 preview text-xs'>{inputValues.assessment_code}</td>
                                                                </tr></>
                                                        ) : (
                                                            <tr>
                                                                <td className='mb-2 mr-2 preview text-xs title'>Project Code</td>
                                                                <td className='mb-2 mr-2 preview text-xs'>{inputValues.assessment_code}</td>
                                                            </tr>
                                                        )}
                                                        {admin_id == '13' ? (
                                                            <tr>
                                                                <td className='mb-2 mr-2 preview text-xs title'>Remark</td>
                                                                <td className='mb-2 mr-2 preview text-xs'>{inputValues.bookingReason}</td>
                                                            </tr>
                                                        ) : (
                                                            <tr>
                                                                <td className='mb-2 mr-2 preview text-xs title'>Booking Reason</td>
                                                                <td className='mb-2 mr-2 preview text-xs'>{inputValues.bookingReason}</td>
                                                            </tr>
                                                        )}
                                                        {/* <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Preferred Bus</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.Preferred}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Booking Reason</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.bookingReason}</td>
                                                        </tr> */}
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Employee Details</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>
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
                                                    onClick={() => { handleClear() }}

                                                >
                                                    Back
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-success success test2"
                                                    onClick={(handleSubmit)}
                                                    disabled={buttonDisabled}
                                                >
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
                <Transition appear show={Modal2} as={Fragment}>
                    <Dialog as="div" open={Modal2} onClose={() => { }}>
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
                            <div className="testste flex min-h-screen items-start justify-center px-4" style={{ width: "50%", margin: "auto" }}>
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel
                                        as="div"
                                        className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark"
                                    >
                                        <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                            <div className="text-sm font-bold">Preview Booking Details</div>
                                            <button
                                                type="button"
                                                className="text-white-dark hover:text-dark"
                                                style={{ color: 'red' }}
                                                onClick={() => { handleClear() }}
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-4">
                                            <>
                                                <div className='mb-2 flex justify-center'>
                                                    <span style={{ fontSize: '12px', color: "green" }}>Please review the booking details before proceeding</span>
                                                </div>
                                                <table>
                                                    <tbody>
                                                        {spoc_admin_id && (
                                                            <tr>
                                                                <td className='mb-2 mr-2 preview text-xs title'> Select Booking Reason </td>
                                                                <td className='mb-2 mr-2 preview text-xs'>{inputValues.selectReason2}</td>
                                                            </tr>
                                                        )}
                                                        {spoc_admin_id && (
                                                            <tr>
                                                                <td className='mb-2 mr-2 preview text-xs title'> Is Extra Driver Needed?</td>
                                                                <td className='mb-2 mr-2 preview text-xs'>{inputValues.ExtraDriver}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Pickup city</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{Pickupcity2}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Taxi Type </td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{selectedTaxiName1}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Pickup Location</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.pickupLocation2}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Drop Location</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.dropLocation}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Pickup Date-Time</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{formatDatePreivew(inputValues.pickupDateTime2)}</td>
                                                        </tr>
                                                        {has_assessment_codes ? (
                                                            <><tr>
                                                                <td className='mb-2 mr-2 preview text-xs title'>Assessment City</td>
                                                                <td className='mb-2 mr-2 preview text-xs'>{inputValues.assessment_city2}</td>
                                                            </tr><tr>
                                                                    <td className='mb-2 mr-2 preview text-xs title'>Assessment Code</td>
                                                                    <td className='mb-2 mr-2 preview text-xs'>{inputValues.assessment_code2}</td>
                                                                </tr></>
                                                        ) : (
                                                            <tr>
                                                                <td className='mb-2 mr-2 preview text-xs title'>Project Code</td>
                                                                <td className='mb-2 mr-2 preview text-xs'>{inputValues.assessment_code2}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>No. Of Days</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.numberOfDays2}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Selected Package</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{selectedpackagename2}</td>
                                                        </tr>
                                                        {admin_id == '13' ? (
                                                            <tr>
                                                                <td className='mb-2 mr-2 preview text-xs title'>Remark</td>
                                                                <td className='mb-2 mr-2 preview text-xs'>{inputValues.bookingReason2}</td>
                                                            </tr>
                                                        ) : (
                                                            <tr>
                                                                <td className='mb-2 mr-2 preview text-xs title'>Booking Reason</td>
                                                                <td className='mb-2 mr-2 preview text-xs'>{inputValues.bookingReason2}</td>
                                                            </tr>
                                                        )}
                                                        {/* <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Preferred Bus</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.Preferred}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Booking Reason</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.bookingReason}</td>
                                                        </tr> */}
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Employee Details</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>
                                                                {employeeDetails2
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
                                                    onClick={() => { handleClear() }}

                                                >
                                                    Back
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-success success test2"
                                                    onClick={(handleSubmit2)}
                                                    disabled={buttonDisabled}
                                                >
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
                <Transition appear show={Modal3} as={Fragment}>
                    <Dialog as="div" open={Modal3} onClose={() => { }}>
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
                            <div className="testste flex min-h-screen items-start justify-center px-4" style={{ width: "50%", margin: "auto" }}>
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-out duration-300"
                                    enterFrom="opacity-0 scale-95"
                                    enterTo="opacity-100 scale-100"
                                    leave="ease-in duration-200"
                                    leaveFrom="opacity-100 scale-100"
                                    leaveTo="opacity-0 scale-95"
                                >
                                    <Dialog.Panel
                                        as="div"
                                        className="panel my-8 w-full max-w-lg overflow-hidden rounded-lg border-0 p-0 text-black dark:text-white-dark"
                                    >
                                        <div className="flex items-center justify-between bg-[#fbfbfb] px-5 py-3 dark:bg-[#121c2c]">
                                            <div className="text-sm font-bold">Preview Booking Details</div>
                                            <button
                                                type="button"
                                                className="text-white-dark hover:text-dark"
                                                style={{ color: 'red' }}
                                                onClick={() => { handleClear() }}
                                            >
                                                <IconX />
                                            </button>
                                        </div>
                                        <div className="p-4">
                                            <>
                                                <div className='mb-2 flex justify-center'>
                                                    <span style={{ fontSize: '12px', color: "green" }}>Please review the booking details before proceeding</span>
                                                </div>
                                                <table>
                                                    <tbody>
                                                        {spoc_admin_id && (
                                                            <tr>
                                                                <td className='mb-2 mr-2 preview text-xs title'> Select Booking Reason </td>
                                                                <td className='mb-2 mr-2 preview text-xs'>{inputValues.selectReason3}</td>
                                                            </tr>
                                                        )}
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Pickup city</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{Pickupcity3}</td>
                                                        </tr>
                                                        {/* <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Taxi Type </td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{selectedTaxiName1}</td>
                                                        </tr> */}
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Pickup Location</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.pickupLocation3}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Drop Location</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.dropLocation3}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Pickup Date-Time</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{formatDatePreivew(inputValues.pickupDateTime3)}</td>
                                                        </tr>
                                                        {/* <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Selected Package</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{selectedpackagename2}</td>
                                                        </tr> */}
                                                        {has_assessment_codes ? (
                                                            <><tr>
                                                                <td className='mb-2 mr-2 preview text-xs title'>Assessment City</td>
                                                                <td className='mb-2 mr-2 preview text-xs'>{inputValues.assessment_city3}</td>
                                                            </tr><tr>
                                                                    <td className='mb-2 mr-2 preview text-xs title'>Assessment Code</td>
                                                                    <td className='mb-2 mr-2 preview text-xs'>{inputValues.assessment_code3}</td>
                                                                </tr></>
                                                        ) : (
                                                            <tr>
                                                                <td className='mb-2 mr-2 preview text-xs title'>Project Code</td>
                                                                <td className='mb-2 mr-2 preview text-xs'>{inputValues.assessment_code3}</td>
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
                                                        {admin_id == '13' ? (
                                                            <tr>
                                                                <td className='mb-2 mr-2 preview text-xs title'>Remark</td>
                                                                <td className='mb-2 mr-2 preview text-xs'>{inputValues.bookingReason3}</td>
                                                            </tr>
                                                        ) : (
                                                            <tr>
                                                                <td className='mb-2 mr-2 preview text-xs title'>Booking Reason</td>
                                                                <td className='mb-2 mr-2 preview text-xs'>{inputValues.bookingReason3}</td>
                                                            </tr>
                                                        )}
                                                        {/* <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Preferred Bus</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.Preferred}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Booking Reason</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>{inputValues.bookingReason}</td>
                                                        </tr> */}
                                                        <tr>
                                                            <td className='mb-2 mr-2 preview text-xs title'>Employee Details</td>
                                                            <td className='mb-2 mr-2 preview text-xs'>
                                                                {employeeDetails3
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
                                                    onClick={() => { handleClear() }}

                                                >
                                                    Back
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-success success test2"
                                                    onClick={(handleSubmit3)}
                                                    disabled={buttonDisabled}
                                                >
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
                    <h5 className="heading_text font-bold dark:text-white-light ml-2">Add Taxi Booking</h5>
                </div>
                <div className="mb-5">
                    <Tab.Group>
                        <Tab.List className="mt-3 flex flex-wrap justify-center border-b border-white-light dark:border-[#191e3a]">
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
                            {spoc_admin_id && (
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
                            <Tab.Panel>
                                <form className="md:space-y-0.5 md:p-5 ">
                                    <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                                        <div className="lg:grid-rows-5 ">
                                            {spoc_admin_id && (
                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Booking Reason<span className='text-red-500'>*</span>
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
                                                            <option value="Local Cab Usage for Outside Associate">Local Cab Usage for Outside Associate</option>
                                                            <option value="Exceptional Manpower Movement With NOM Approval">Exceptional Manpower Movement With NOM Approval</option>
                                                        </select>
                                                        {reqerrors.selectReason && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{String(reqerrors.selectReason)}</div>}
                                                    </div>
                                                </div>
                                            )}
                                            <div className="flex flex-row items-center w-full gap-11 sm:gap-4 mt-5">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Pickup City<span className='text-red-500'>*</span>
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
                                                                    clearErrors('pickupCity');
                                                                    field.onChange(selectedOption);
                                                                    if (!selectedOption) {
                                                                        handleInputChange('taxiType', '');
                                                                    }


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
                                            <div className="flex flex-row items-center w-full gap-11 sm:gap-4 mt-5">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Taxi Type<span className='text-red-500'>*</span>
                                                </label>
                                                <div className="sm:flex-row flex-col center w-full">
                                                    <select
                                                        id="ctnSelect1"
                                                        className="form-select "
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
                                            <div className="flex flex-row items-center w-full gap-11 sm:gap-4 mt-5">
                                                <label htmlFor="pickupLocation" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Pickup Location<span className='text-red-500'>*</span>
                                                </label>
                                                <div className="sm:flex-row flex-col center w-full">
                                                    <ReactGoogleAutocomplete
                                                        apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                        // apiKey="AIzaSyDhNKv2nSAgOoF7-O2zfQrgvYxSy4PDT2c"
                                                        language="en"
                                                        id="PickupLocation1"
                                                        className="form-input"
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
                                            <div className="flex flex-row items-center w-full gap-11 sm:gap-4 mt-5">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Pickup Date-Time<span className='text-red-500'>*</span>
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
                                                                        minDate: getCurrentDateTime(),
                                                                        onReady: (selectedDates, dateStr, instance) => setupDatePicker(instance),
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

                                            {has_assessment_codes ? (
                                                <div className="flex flex-row items-center w-full gap-10 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Assessment Code <span className='text-red-500'>*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <Controller
                                                            name="assessment_code"
                                                            control={control}
                                                            rules={{ required: 'Enter the Assessment Code' }}
                                                            render={({ field }) => (
                                                                <Select
                                                                    id="assessment_code"
                                                                    className="Select input ml-0.5 sm:ml-0"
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
                                                <div className="flex flex-row items-center w-full gap-10 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Project Code <span className='text-red-500'>*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <Controller
                                                            name="assessment_code"
                                                            control={control}
                                                            rules={{ required: 'Select the Project Code' }}
                                                            render={({ field }) => (
                                                                <Select
                                                                    id="assessment_code"
                                                                    className="Select input ml-0.5 sm:ml-0"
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
                                                        Project Code<span className='text-red-500'>*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <input
                                                            id="assessment_code"
                                                            type='text'
                                                            placeholder='Enter the project code'
                                                            className=" form-input text-white-dark"
                                                            value={inputValues.assessment_code}

                                                            onChange={(e) => {
                                                                // const value = e.target.value;
                                                                // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                                handleInputChange('assessment_code', e.target.value);
                                                                // handleInputChange('bookingReason', e.target.value);
                                                                clearErrors('assessment_code');
                                                            }}
                                                            autoComplete='off'
                                                        />

                                                        {reqerrors.assessment_code && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.assessment_code}</div>}
                                                    </div>
                                                </div>
                                            )}
                                            {has_assessment_codes && (
                                                <div className="flex flex-row items-center w-full gap-10 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Assessment City<span className='text-red-500'>*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <Controller
                                                            name="assessment_city"
                                                            control={control}
                                                            rules={{ required: 'Enter the Assessment code' }}
                                                            render={({ field }) => (
                                                                <Select
                                                                    id="assessment_city"
                                                                    className="Select input ml-0.5 sm:ml-0 "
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
                                            {spoc_admin_id && (
                                                <div className="flex flex-row items-center w-full gap-11 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Expected Hours Usage<span className='text-red-500'>*</span>
                                                    </label>

                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <input
                                                            id="expectedHoursUsage"
                                                            type="number"
                                                            className="form-input"
                                                            value={inputValues.expectedHoursUsage}
                                                            onChange={(e) => handleInputChange('expectedHoursUsage', e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                            )}
                                            {spoc_admin_id && (
                                                <div className="flex flex-row items-center w-full gap-11 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Expected kms Usage<span className='text-red-500'>*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <input
                                                            id="expectedKmsUsage"
                                                            type="number"
                                                            className="form-input"
                                                            value={inputValues.expectedKmsUsage}
                                                            onChange={(e) => handleInputChange('expectedKmsUsage', e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                            )}
                                            {spoc_admin_id && (
                                                <div className="flex flex-row items-center w-full gap-11 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Suggested Package<span className='text-red-500'>*</span>
                                                    </label>

                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <input
                                                            id="suggestedPackage"
                                                            type="text"
                                                            className="form-input"
                                                            value={packages.length > 0 ? packages[0].package_name : ''}
                                                            onChange={(e) => handleInputChange('suggestedPackage', e.target.value)}
                                                        />
                                                    </div>
                                                </div>
                                            )}

                                            <div className="flex flex-row items-center w-full gap-11 sm:gap-4 mt-5">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Select Package<span className='text-red-500'>*</span>
                                                </label>
                                                <div className="sm:flex-row flex-col center w-full">
                                                    <select id="ctnSelect1" className="form-select " onChange={handleselected} disabled={!inputValues.taxiType}>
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
                                            {admin_id == '13' ? (
                                                <div className="flex flex-row items-center w-full gap-11 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Remark<span className='text-red-500'>*</span>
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
                                                                handleInputChange('bookingReason', e.target.value)
                                                            }}
                                                            autoComplete="off"
                                                        // onBlur={() => handleInputBlur('bookingReason')}
                                                        />
                                                        {reqerrors.bookingReason && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.bookingReason}</div>}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="flex flex-row items-center w-full gap-11 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Booking Reason/ Comment<span className='text-red-500'>*</span>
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
                                                                handleInputChange('bookingReason', e.target.value)
                                                            }}
                                                            autoComplete="off"
                                                        // onBlur={() => handleInputBlur('bookingReason')}
                                                        />
                                                        {reqerrors.bookingReason && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.bookingReason}</div>}
                                                    </div>
                                                </div>
                                            )}
                                            {hasSingleEmployee === 0 && (
                                                <div className="flex flex-row items-center w-full gap-11 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Number Of Employee<span className='text-red-500'>*</span>
                                                    </label>

                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <select
                                                            id="ctnSelect1"
                                                            className="form-select "
                                                            // onBlur={() => handleInputBlur('suggestedPackage')}
                                                            onChange={(e) => handleNumberOfEmployeesChange(e.target.value)}
                                                        >
                                                            {/* <option value="">--select--</option> */}
                                                            {optionsArray.map((option) => (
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

                                    <hr></hr>
                                    <br></br>
                                    {hasSingleEmployee === 0 && (
                                        <>
                                            <div>
                                                <h5 className="heading_text font-bold dark:text-white-light ml-2 text-center">Employee Details</h5>
                                            </div>
                                            <br />
                                            <div className="grid lg:grid-cols-1 p-2 gap-5 Add_form">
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
                                                                Employee {index + 1} <span className='text-red-500'>*</span>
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
                                                                        menuPlacement='auto'
                                                                        styles={customStyles}
                                                                    />
                                                                    {reqerrors[employeeKey] && <div className="error">{reqerrors[employeeKey]}</div>}
                                                                </div>

                                                                <div className="sm:flex-row flex-col mb-1 center w-full">
                                                                    <label>Contact No</label>
                                                                    <input
                                                                        id={`contact_number${index + 1}`}
                                                                        type="text"
                                                                        placeholder="Contact Number"
                                                                        className="form-input"
                                                                        value={(employeeDetails[index] as Employee)?.people_contact || 'NA'}
                                                                        // onChange={handleContactChange}
                                                                        onKeyPress={handleKeypress}
                                                                        style={{ color: 'grey' }}
                                                                        readOnly
                                                                    />
                                                                    {/* {reqerrors[contactKey] && <div className="error">{reqerrors[contactKey]}</div>} */}
                                                                </div>

                                                                <div className="sm:flex-row flex-col mb-1 center w-full">
                                                                    <label>Email</label>
                                                                    <input
                                                                        id={`people_email${index + 1}`}
                                                                        type="text"
                                                                        placeholder="Age Of Passenger"
                                                                        className="form-input"
                                                                        value={(employeeDetails[index] as Employee)?.people_email || 'NA'}
                                                                        // onChange={handleAgeChange}
                                                                        onKeyDown={(e) => {
                                                                            const key = e.key;
                                                                            const value = (e.target as HTMLInputElement).value;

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

                                                                <div className="sm:flex-row flex-col mb-1 center w-full">
                                                                    <label>Gender</label>
                                                                    <input
                                                                        id={`gender${index + 1}`}
                                                                        placeholder="Gender"
                                                                        style={{ color: 'grey' }}
                                                                        readOnly
                                                                        className="form-input text-white-dark"
                                                                        value={(employeeDetails[index] as Employee)?.gender || 'NA'}

                                                                    // onChange={handleGenderChange}
                                                                    />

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
                                        </>
                                    )}
                                    {is_local_0 && <h6 className="red-text text-center">You do not have access to request local booking.</h6>}

                                    {has_auth_level && is_local && (
                                        <div className="flex justify-center">
                                            <div>
                                                <button type="submit" className="btn btn-primary mr-2 button_color" onClick={validateForm} disabled={buttonDisabled}>
                                                    Send For Approval And Book
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                    {has_auth_level2 && is_local && (
                                        <div className="flex justify-center">
                                            <div>
                                                <button type="submit" className="btn btn-primary mr-2 button_color" onClick={validateForm} disabled={buttonDisabled}>
                                                    Book Now
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </form>
                            </Tab.Panel>
                            <Tab.Panel>
                                <form className="md:space-y-0.5 md:p-5 " onSubmit={validateForm2}>
                                    <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                                        <div className="lg:grid-rows-6 ">
                                            {spoc_admin_id && (
                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Booking Reason<span className='text-red-500'>*</span>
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
                                                            <option value="Local Cab Usage for Outside Associate">Local Cab Usage for Outside Associate</option>
                                                            <option value="Exceptional Manpower Movement With NOM Approval">Exceptional Manpower Movement With NOM Approval</option>
                                                        </select>
                                                        {reqerrors.selectReason2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{String(reqerrors.selectReason2)}</div>}
                                                    </div>
                                                </div>
                                            )}

                                            <div className="flex flex-row items-center w-full gap-9 sm:gap-4 mt-5">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Pickup City<span className='text-red-500'>*</span>
                                                </label>
                                                <div className="sm:flex-row flex-col center w-full">
                                                    <Controller
                                                        name="pickupCity2"
                                                        control={control}
                                                        // rules={{ required: 'Enter the Assessment Code' }}
                                                        render={({ field }) => (
                                                            <Select
                                                                id="pickupCity2"
                                                                className="Select input ml-0.5 sm:ml-0"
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
                                            <div className="flex flex-row items-center w-full gap-9  sm:gap-4 mt-5">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Taxi Type<span className='text-red-500'>*</span>
                                                </label>
                                                <div className="sm:flex-row flex-col center w-full">
                                                    <select
                                                        id="ctnSelect1"
                                                        className="form-select ml-1 sm:ml-0"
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
                                            <div className="flex flex-row items-center w-full gap-10 sm:gap-4 mt-5">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Pickup Location<span className='text-red-500'>*</span>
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
                                            <div className="flex flex-row items-center w-full gap-9 sm:gap-4 mt-5">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Drop Location<span className='text-red-500'>*</span>
                                                </label>
                                                <div className="sm:flex-row flex-col center w-full">
                                                    <ReactGoogleAutocomplete
                                                        apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                        language="en"
                                                        className="form-input ml-0.5 sm:ml-0"
                                                        // isSearchable={true}
                                                        id="droplocation1"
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
                                            <div className="flex flex-row items-center w-full gap-9 sm:gap-4 mt-5">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Select Package<span className='text-red-500'>*</span>
                                                </label>
                                                <div className="sm:flex-row flex-col center w-full">
                                                    <select id="ctnSelect1" className="form-select ml-0.5 sm:ml-0" onChange={handleselected2} disabled={!inputValues.taxiType2}>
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

                                            <div className="flex flex-row items-center w-full gap-9 sm:gap-4 mt-5">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Number Of Employee<span className='text-red-500'>*</span>
                                                </label>
                                                <div className="sm:flex-row flex-col center w-full">
                                                    <select
                                                        id="ctnSelect1"
                                                        className="form-select ml-0.5 sm:ml-0"
                                                        // onBlur={() => handleInputBlur('numberOfEmployees2')}
                                                        onChange={(e) => handleNumberOfEmployeesChange2(e.target.value)}
                                                    >
                                                        {/* <option value="">--select--</option> */}
                                                        {optionsArray2.map((option) => (
                                                            <option key={option} value={option}>
                                                                {option}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="lg:grid-rows-6 ">
                                            {spoc_admin_id && (
                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Is Extra Driver Needed?<span className='text-red-500'>*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <select
                                                            id="selectReason"
                                                            className="form-select text-white-dark"
                                                            value={inputValues.ExtraDriver}
                                                            {...register('ExtraDriver', { required: ' Select This' })}
                                                            onChange={(e) => {
                                                                handleInputChange('ExtraDriver', e.target.value);
                                                                clearErrors('ExtraDriver');
                                                            }}
                                                        // onBlur={() => handleInputBlur('busPriority_1')}
                                                        >
                                                            <option value="">--Select--</option>
                                                            <option value="yes">yes</option>
                                                            <option value="No">No</option>

                                                        </select>
                                                        {reqerrors.ExtraDriver && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{String(reqerrors.ExtraDriver)}</div>}
                                                    </div>
                                                </div>
                                            )}
                                            <div className="flex flex-row items-center w-full gap-10 sm:gap-4 mt-5">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Number Of Days<span className='text-red-500'>*</span>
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
                                            <div className="flex flex-row items-center w-full gap-10 sm:gap-4 mt-5">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Pickup Date-Time<span className='text-red-500'>*</span>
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
                                                                        onReady: (selectedDates, dateStr, instance) => setupDatePicker(instance),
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
                                            {has_assessment_codes ? (
                                                <div className="flex flex-row items-center w-full gap-10 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Assessment Code<span className='text-red-500'>*</span>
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
                                                <div className="flex flex-row items-center w-full gap-10 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Project Code<span className='text-red-500'>*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <Controller
                                                            name="assessment_code2"
                                                            control={control}
                                                            rules={{ required: 'Select the Project Code' }}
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
                                                        Project Code<span className='text-red-500'>*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <input
                                                            id="assessment_code"
                                                            type='text'
                                                            placeholder='Enter the project code'
                                                            className=" form-input text-white-dark"
                                                            value={inputValues.assessment_code2}

                                                            onChange={(e) => {
                                                                // const value = e.target.value;
                                                                // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                                handleInputChange('assessment_code2', e.target.value);
                                                                // handleInputChange('bookingReason', e.target.value);
                                                                clearErrors('assessment_code2');
                                                            }}
                                                            autoComplete='off'
                                                        />

                                                        {reqerrors.assessment_code2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.assessment_code2}</div>}
                                                    </div>
                                                </div>
                                            )}
                                            {has_assessment_codes && (
                                                <div className="flex flex-row items-center w-full gap-10  sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Assessment City<span className='text-red-500' >*</span>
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
                                                <div className="flex flex-row items-center w-full gap-10 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Remark<span className='text-red-500'>*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <textarea
                                                            id="bookingReason"
                                                            // type="text"
                                                            placeholder="Remark"
                                                            className="textarea"
                                                            value={inputValues.bookingReason2}
                                                            onChange={(e) => {
                                                                // const value = e.target.value;
                                                                // // Only allow alphabets and numbers (alphanumeric characters)
                                                                // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                                handleInputChange('bookingReason2', e.target.value);
                                                            }}
                                                            autoComplete="off"
                                                        // onBlur={() => handleInputBlur('bookingReason2')}
                                                        />
                                                        {reqerrors.bookingReason2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.bookingReason2}</div>}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="flex flex-row items-center w-full gap-10 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Booking Reason/ Comment<span className='text-red-500'>*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <textarea
                                                            id="bookingReason"
                                                            // type="text"
                                                            placeholder="Reason/Comment For Booking"
                                                            className="textarea"
                                                            value={inputValues.bookingReason2}
                                                            onChange={(e) => {
                                                                // const value = e.target.value;
                                                                // // Only allow alphabets and numbers (alphanumeric characters)
                                                                // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                                handleInputChange('bookingReason2', e.target.value);
                                                            }}
                                                            autoComplete="off"
                                                        // onBlur={() => handleInputBlur('bookingReason2')}
                                                        />
                                                        {reqerrors.bookingReason2 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.bookingReason2}</div>}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <hr></hr>
                                    <br></br>
                                    {hasSingleEmployee === 0 && (
                                        <>
                                            <div>
                                                <h5 className="text-sm font-semibold dark:text-white-light ml-2 text-center">Employee details</h5>
                                            </div>
                                            <br></br>
                                            <div className="grid lg:grid-cols-1 p-2 gap-5 Add_form">
                                                {[...Array(numberOfEmployees2)].map((_, index) => {
                                                    const employeeKey2 = `employee${index + 1}` as keyof InputState;
                                                    // Filter options to exclude already selected employees
                                                    const availableOptions = employee
                                                        .filter((emp) => !selectedEmployees2.has(emp.people_name) || emp.people_name === previousSelections[index])
                                                        .map((emp) => ({
                                                            value: emp.people_name,
                                                            label: `${emp.people_name} | ${emp.people_cid}`,
                                                        }));

                                                    return (
                                                        <div key={index} className="flex flex-row w-full gap-4">
                                                            <label htmlFor={`employee${index + 1}`} className="mb-0 mt-6 pt-4 label_width_employee sm:ltr:mr-2 rtl:ml-2">
                                                                Employee {index + 1} <span className='text-red-500'>*</span>
                                                            </label>
                                                            <div className="grid lg:grid-cols-5 mt-3 w-full">
                                                                <div className="mb-3">
                                                                    <label>Employee Name | ID</label>
                                                                    <Select
                                                                        id={`employee${index + 1}`}
                                                                        className="Select2"
                                                                        options={availableOptions}
                                                                        value={
                                                                            employeeDetails2[index] && (employeeDetails2[index] as Employee).people_name
                                                                                ? {
                                                                                    value: (employeeDetails2[index] as Employee).people_name,
                                                                                    label: `${(employeeDetails2[index] as Employee).people_name} | ${(employeeDetails2[index] as Employee).people_cid}`,
                                                                                }
                                                                                : null
                                                                        }
                                                                        onChange={(selectedOption: any) => {
                                                                            handleEvent2(index, selectedOption?.value || null);
                                                                            clearAllErrors(index);
                                                                        }}
                                                                        isSearchable
                                                                        isClearable
                                                                        menuPortalTarget={document.body}
                                                                        menuPlacement='auto'
                                                                        styles={customStyles}
                                                                    />
                                                                    {reqerrors[employeeKey2] && <div className="error">{reqerrors[employeeKey2]}</div>}
                                                                </div>
                                                                <div className="sm:flex-row flex-col mb-3 center w-full">
                                                                    <label>Contact</label>
                                                                    <input
                                                                        id={`contact_number${index + 1}`}
                                                                        type="text"
                                                                        placeholder="Contact Number"
                                                                        className="form-input"
                                                                        value={(employeeDetails2[index] as Employee)?.people_contact || 'NA'}
                                                                        onChange={(e) => handleChange2(index, 'people_contact', e.target.value)}
                                                                        onKeyPress={handleKeypress}
                                                                        style={{ color: 'grey' }}
                                                                        readOnly
                                                                    />
                                                                    {/* {reqerrors[contactKey2] && <div className="error">{reqerrors[contactKey2]}</div>} */}
                                                                </div>
                                                                <div className="sm:flex-row flex-col mb-3 center w-full">
                                                                    <label>Email</label>
                                                                    <input
                                                                        id={`people_email${index + 1}`}
                                                                        type="text"
                                                                        placeholder="Age Of Passenger"
                                                                        className="form-input"
                                                                        value={(employeeDetails2[index] as Employee)?.people_email || 'NA'}
                                                                        onChange={(e) => handleChange2(index, 'people_email', e.target.value)}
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
                                                                    {/* {reqerrors[`age${index + 1}`] && <div className="error">{reqerrors[`age${index + 1}`]}</div>} */}
                                                                </div>
                                                                <div className="sm:flex-row flex-col mb-3 center w-full">
                                                                    <label>Gender</label>
                                                                    <input
                                                                        id={`gender${index + 1}`}
                                                                        placeholder="Gender"
                                                                        className="form-input text-white-dark"
                                                                        value={(employeeDetails2[index] as Employee)?.gender || 'NA'}
                                                                        onChange={(e) => handleChange2(index, 'gender', e.target.value)}
                                                                        style={{ color: 'grey' }}
                                                                        readOnly
                                                                    />

                                                                    {/* {reqerrors[`gender${index + 1}`] && <div className="error">{reqerrors[`gender${index + 1}`]}</div>} */}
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
                                        </>
                                    )}
                                    {is_outstation_0 && <h6 className="red-text text-center">You do not have access to request outstation booking.</h6>}

                                    {has_auth_level && is_outstation && (
                                        <div className="flex justify-center">
                                            <div>
                                                <button type="submit" className="btn btn-primary mr-2 button_color" disabled={buttonDisabled}>
                                                    Send For Approval And Book
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                    {has_auth_level2 && is_outstation && (
                                        <div className="flex justify-center">
                                            <div>
                                                <button type="submit" className="btn btn-primary mr-2 button_color" disabled={buttonDisabled}>
                                                    Book Now
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </form>
                            </Tab.Panel>
                            <Tab.Panel>
                                <form className="space-y-0.5 p-5 " onSubmit={validateForm3}>
                                    <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                                        <div className="lg:grid-rows-6 ">
                                            {spoc_admin_id && (
                                                <div className="flex flex-row items-center w-full gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Select Booking Reason<span className='text-red-500'>*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <select
                                                            id="selectReason"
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
                                                            <option value="Local Cab Usage for Outside Associate">Local Cab Usage for Outside Associate</option>
                                                            <option value="Exceptional Manpower Movement With NOM Approval">Exceptional Manpower Movement With NOM Approval</option>
                                                        </select>
                                                        {reqerrors.selectReason3 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{String(reqerrors.selectReason3)}</div>}
                                                    </div>
                                                </div>
                                            )}
                                            <div className="flex flex-row items-center w-full gap-7 sm:gap-4 mt-5">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Pickup City<span className='text-red-500'>*</span>
                                                </label>
                                                <div className="sm:flex-row flex-col center w-full">
                                                    <Controller
                                                        name="pickupCity2"
                                                        control={control}
                                                        // rules={{ required: 'Enter the Assessment Code' }}
                                                        render={({ field }) => (
                                                            <Select
                                                                id="pickupCity3"
                                                                className="Select input ml-2.5 sm:ml-0"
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
                                            <div className="flex flex-row items-center w-full gap-10 sm:gap-4 mt-5">
                                                <label htmlFor="pickupLocation" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Pickup Location<span className='text-red-500'>*</span>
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
                                                <div className="flex flex-row items-center w-full gap-8 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Assessment Code<span className='text-red-500'>*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <Controller
                                                            name="assessment_code3"
                                                            control={control}
                                                            // rules={{ required: 'Enter the Assessment Code' }}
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
                                                        Project Code<span className='text-red-500'>*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <input
                                                            id="assessment_code"
                                                            type='text'
                                                            placeholder='Enter the project code'
                                                            className=" form-input text-white-dark"
                                                            value={inputValues.assessment_code3}

                                                            onChange={(e) => {
                                                                // const value = e.target.value;
                                                                // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                                handleInputChange('assessment_code3', e.target.value);
                                                                // handleInputChange('bookingReason', e.target.value);
                                                                clearErrors('assessment_code3');
                                                            }}
                                                            autoComplete='off'
                                                        />

                                                        {reqerrors.assessment_code3 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.assessment_code3}</div>}
                                                    </div>
                                                </div>
                                            )}
                                            <div className="flex flex-row items-center w-full gap-9 sm:gap-4 mt-5">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Drop Location<span className='text-red-500'>*</span>
                                                </label>
                                                <div className="sm:flex-row flex-col center w-full">
                                                    <ReactGoogleAutocomplete
                                                        apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                        language="en"
                                                        className="form-input ml-1 sm:ml-0"
                                                        // isSearchable={true}
                                                        id="droplocation2"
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
                                            <div className="flex flex-row items-center w-full gap-10 sm:gap-4 mt-5">
                                                <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                    Pickup Date-Time<span className='text-red-500'>*</span>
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
                                                                        onReady: (selectedDates, dateStr, instance) => setupDatePicker(instance),
                                                                        onChange: (dates, dateStr, instance) => onDateChange3(dates, dateStr, instance, field),
                                                                    }}
                                                                    value={value || inputValues.pickupDateTime3} // Set value once
                                                                    placeholder="DD-MM-YYYY"
                                                                    className="form-input "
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
                                                <div className="flex flex-row items-center w-full gap-10 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Remark<span className='text-red-500'>*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <textarea
                                                            id="bookingReason"
                                                            // type="text"
                                                            placeholder="Remark"
                                                            className="textarea"
                                                            value={inputValues.bookingReason3}
                                                            onChange={(e) => {
                                                                // const value = e.target.value;
                                                                // Only allow alphabets and numbers (alphanumeric characters)
                                                                // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                                handleInputChange('bookingReason3', e.target.value);
                                                            }}
                                                            autoComplete="off"
                                                        // onBlur={() => handleInputBlur('bookingReason2')}
                                                        />
                                                        {reqerrors.bookingReason3 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.bookingReason3}</div>}
                                                    </div>
                                                </div>
                                            ) : (
                                                <div className="flex flex-row items-center w-full gap-10 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Booking Reason/ Comment<span className='text-red-500'>*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <textarea
                                                            id="bookingReason"
                                                            // type="text"
                                                            placeholder="Reason/Comment For Booking"
                                                            className="textarea"
                                                            value={inputValues.bookingReason3}
                                                            onChange={(e) => {
                                                                // const value = e.target.value;
                                                                // Only allow alphabets and numbers (alphanumeric characters)
                                                                // const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                                                handleInputChange('bookingReason3', e.target.value);
                                                            }}
                                                            autoComplete="off"
                                                        // onBlur={() => handleInputBlur('bookingReason2')}
                                                        />
                                                        {reqerrors.bookingReason3 && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0 ">{reqerrors.bookingReason3}</div>}
                                                    </div>
                                                </div>
                                            )}
                                            {has_assessment_codes && (
                                                <div className="flex flex-row items-center w-full gap-8 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Assessment City<span className='text-red-500'>*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <Controller
                                                            name="assessment_city3"
                                                            control={control}
                                                            // rules={{ required: 'Enter the Assessment code' }}
                                                            render={({ field }) => (
                                                                <Select
                                                                    id="assessment_city3"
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
                                            {hasSingleEmployee === 0 && (
                                                <div className="flex flex-row items-center w-full gap-10 sm:gap-4 mt-5">
                                                    <label htmlFor="horizontalEmail" className="w-1/4 sm:ltr:mr-2 rtl:ml-2">
                                                        Number Of Employee<span className='text-red-500'>*</span>
                                                    </label>
                                                    <div className="sm:flex-row flex-col center w-full">
                                                        <select
                                                            id="ctnSelect1"
                                                            className="form-select text-white-dark"
                                                            // onBlur={() => handleInputBlur('numberOfEmployees2')}
                                                            onChange={(e) => handleNumberOfEmployeesChange3(e.target.value)}
                                                        >
                                                            <option value="1">1</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <hr></hr>
                                    <br></br>
                                    {hasSingleEmployee === 0 && (
                                        <>
                                            <div>
                                                <h5 className="text-sm font-semibold dark:text-white-light ml-2 text-center">EMPLOYEE DETAILS</h5>
                                            </div>
                                            <br />
                                            <div className="grid lg:grid-cols-1 p-2 Add_form space-y-2">
                                                {[...Array(numberOfEmployees3)].map((_, index) => {
                                                    const employeeKey3 = `employee${index + 1}` as keyof InputState;
                                                    // Filter options to exclude already selected employees
                                                    const availableOptions = employee
                                                        .filter((emp) => !selectedEmployees3.has(emp.people_name) || emp.people_name === previousSelections[index])
                                                        .map((emp) => ({
                                                            value: emp.people_name,
                                                            label: `${emp.people_name} | ${emp.people_cid}`,
                                                        }));

                                                    return (
                                                        <div key={index} className="flex flex-row w-full gap-4">
                                                            <label htmlFor={`employee${index + 1}`} className="mb-0 mt-6 pt-4 label_width_employee sm:ltr:mr-2 rtl:ml-2">
                                                                Employee {index + 1} <span className='text-red-500'>*</span>
                                                            </label>
                                                            <div className="grid lg:grid-cols-5 mt-3 w-full">
                                                                <div className="mb-3">
                                                                    <label>Employee Name | ID</label>
                                                                    <Select
                                                                        id={`employee${index + 1}`}
                                                                        className="Select2"
                                                                        options={availableOptions}
                                                                        value={
                                                                            employeeDetails3[index] && (employeeDetails3[index] as Employee).people_name
                                                                                ? {
                                                                                    value: (employeeDetails3[index] as Employee).people_name,
                                                                                    label: `${(employeeDetails3[index] as Employee).people_name} | ${(employeeDetails3[index] as Employee).people_cid}`,
                                                                                }
                                                                                : null
                                                                        }
                                                                        onChange={(selectedOption: any) => {
                                                                            handleEvent3(index, selectedOption?.value || null);
                                                                            clearAllErrors(index);
                                                                        }}
                                                                        isSearchable
                                                                        isClearable
                                                                        menuPortalTarget={document.body}
                                                                        menuPlacement='auto'
                                                                        styles={customStyles}
                                                                    />
                                                                    {reqerrors[employeeKey3] && <div className="error">{reqerrors[employeeKey3]}</div>}
                                                                </div>
                                                                <div className="sm:flex-row flex-col mb-3 center w-full">
                                                                    <label>Contact</label>
                                                                    <input
                                                                        id={`contact_number${index + 1}`}
                                                                        type="text"
                                                                        placeholder="Contact Number"
                                                                        className="form-input"
                                                                        value={(employeeDetails3[index] as Employee)?.people_contact || 'NA'}
                                                                        onChange={(e) => handleChange3(index, 'people_contact', e.target.value)}
                                                                        onKeyPress={handleKeypress}
                                                                        style={{ color: 'grey' }}
                                                                        readOnly
                                                                    />
                                                                    {/* {reqerrors[contactKey3] && <div className="error">{reqerrors[contactKey3]}</div>} */}
                                                                </div>
                                                                <div className="sm:flex-row flex-col mb-3 center w-full">
                                                                    <label>Email</label>
                                                                    <input
                                                                        id={`people_email${index + 1}`}
                                                                        type="text"
                                                                        placeholder="Age Of Passenger"
                                                                        className="form-input"
                                                                        value={(employeeDetails3[index] as Employee)?.people_email || 'NA'}
                                                                        onChange={(e) => handleChange3(index, 'people_email', e.target.value)}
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
                                                                    {/* {reqerrors[`age${index + 1}`] && <div className="error">{reqerrors[`age${index + 1}`]}</div>} */}
                                                                </div>
                                                                <div className="sm:flex-row flex-col mb-3 center w-full">
                                                                    <label>Gender</label>
                                                                    <input
                                                                        id={`gender${index + 1}`}
                                                                        className="form-input text-white-dark"
                                                                        placeholder=""
                                                                        value={(employeeDetails3[index] as Employee)?.gender || 'NA'}
                                                                        onChange={(e) => handleChange3(index, 'gender', e.target.value)}
                                                                        style={{ color: 'grey' }}
                                                                        readOnly
                                                                    />

                                                                    {/* {reqerrors[`gender${index + 1}`] && <div className="error">{reqerrors[`gender${index + 1}`]}</div>} */}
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
                                        </>
                                    )}
                                    {is_radio_0 && <h6 className="red-text text-center">You do not have access to request radio boking.</h6>}

                                    {has_auth_level && is_radio && (
                                        <div className="flex justify-center">
                                            <div>
                                                <button type="submit" className="btn btn-primary mr-2 button_color" disabled={buttonDisabled}>
                                                    Send For Approval And Book
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                    {has_auth_level2 && is_radio && (
                                        <div className="flex justify-center">
                                            <div>
                                                <button type="submit" className="btn btn-primary mr-2 button_color" disabled={buttonDisabled}>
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
        </div>
    );
};

export default AddTaxiBookings;
