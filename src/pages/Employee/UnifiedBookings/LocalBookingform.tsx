import React, { Fragment, useEffect, useRef, useState } from 'react';
import { API_BASE_URL } from '../../API';
import Select, { SingleValue } from 'react-select';
import ReactGoogleAutocomplete from 'react-google-autocomplete';
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { useSelector } from 'react-redux';
import { IRootState } from '../../../store';
import { Controller, useForm } from 'react-hook-form';
import { an } from '@fullcalendar/core/internal-common';
import { Dialog, Transition } from '@headlessui/react';
// import Preview from '../../Apps/Invoice/Preview';
import IconX from '../../../components/Icon/IconX';
import Swal from 'sweetalert2';
import moment from 'moment';

interface FormData {
    pickupCity: string;
    taxiType: string;
    pickupLocation: string;
    dropLocation: string;
    packages: string;
    pickupDateTime: string;
    days: string;
    remark: string;
    City_name: string;
    Taxi_name: string;
    package_name: string;
    Is_editable: string;
}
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
}
interface PickupOption {
    value: string;
    label: string;
}
interface TaxiType {
    id: number;
    name: string;
}
interface Package {
    package_name: string;
    id: number;
}

type LocalFormProps = {
    OnSave: (name: string, data: FormData, step: number) => void;
    defaultData?: FormData;
    currentStep: number;
};
const LocalForm = React.memo(({ OnSave, defaultData, currentStep }: LocalFormProps) => {
    const access_token = localStorage.getItem('access_token');
    const admin_id = localStorage.getItem('employee_admin_id') || '';
    const user_type = localStorage.getItem('userRole');
    const [Previewmodal, setPreviewModal] = useState(false);
    const currentRole = localStorage.getItem('currentRole');
    const has_project_code = localStorage.getItem('employee_has_project_code') || '';
    const userName = localStorage.getItem(`${currentRole}_userName`) || '';
    const employee_contact = localStorage.getItem('contact') || '';
    const [InputError, setInputError] = useState<Partial<FormData>>({});
    const [Isdisabled, setIsdisabled] = useState(false);
    const [Isedit, setIsedit] = useState(false);
    const [Showadd, Setshowadd] = useState(true);
    const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;

    const {
        register,
        setValue,
        formState: { errors },
        control,
        clearErrors,
    } = useForm();
    const [formData, setFormData] = useState<FormData>(
        defaultData || {
            pickupCity: '',
            taxiType: '',
            pickupLocation: '',
            dropLocation: '',
            packages: '',
            pickupDateTime: '',
            days: '0',
            remark: '',
            City_name: '',
            Taxi_name: '',
            package_name: '',
            Is_editable: '',
        }
    );

    useEffect(() => {
        const shouldFetch = defaultData && defaultData.pickupCity && defaultData.taxiType;
        if (shouldFetch) {
            // Set form data
            setFormData(defaultData);

            // Prepare and call the API
            const fetchPackages = async () => {
                if (access_token && admin_id && user_type) {
                    try {
                        const formPayload = new URLSearchParams();
                        formPayload.append('city_id', defaultData.pickupCity);
                        formPayload.append('taxi_type_id', defaultData.taxiType);
                        formPayload.append('tour_type', '1');
                        formPayload.append('admin_id', admin_id);
                        formPayload.append('user_type', user_type);
                        formPayload.append('access_token', access_token);

                        const response = await fetch(`${API_BASE_URL}/employee/getRateByCityAndTaxi`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formPayload.toString(),
                        });

                        const data = await response.json();

                        if (data.success === '1') {
                            setPackage(data.response.Pkages);
                        } else {
                            setPackage([]);
                        }
                    } catch (err) {
                        console.error('API Error:', err);
                    }
                }
            };

            fetchPackages();
        }
        if (defaultData?.Is_editable == '1') {
            setIsdisabled(true);
            setIsedit(true);
            Setshowadd(false);
        }
    }, [defaultData]);

    const validation = (e: any) => {
        let valid = true;
        const error: Partial<FormData> = {};
        if (!formData.pickupCity) {
            error.pickupCity = 'Select the Pickup City';
            valid = false;
        }
        if (!formData.taxiType) {
            error.taxiType = 'Select Taxi Type';
            valid = false;
        }
        if (!formData.pickupLocation) {
            error.pickupLocation = 'Enter Pickup Location';
            valid = false;
        }
        if (!formData.packages) {
            error.packages = 'Select Package';
            valid = false;
        }
        if (!formData.pickupDateTime) {
            error.pickupDateTime = 'Select Pickup Date';
            valid = false;
        }
        if (!formData.remark) {
            error.remark = 'Enter Remark';
            valid = false;
        }
        handleInputChange('Is_editable', '1');
        setInputError(error);
        if (formData.pickupLocation == formData.dropLocation) {
            Swal.fire({
                // icon: 'warning',
                title: 'Invalid Selection',
                text: 'Pickup and Drop locations cannot be the same. Please select different locations.',
                confirmButtonText: 'OK',
                customClass: 'sweet-alerts',
            });
            return;
        }
        if (valid) {
            setPreviewModal(true);
        }
    };

    const handleSave = () => {
        
        localStorage.removeItem('Local_formData');
        // console.log('After remove:', localStorage.getItem('formData'));
        // localStorage.setItem('Journey_Date', formData.pickupDateTime);
        // setFormData(prev => ({ ...prev, Is_Add: 1 }));
        const formName = `Local`;
        const ActiveStep = currentStep;
        OnSave(formName, formData, ActiveStep); // send data to parent
    };

    const handle = (fieldName: keyof InputState, value: string) => {
        setFormData((prevData) => {
            const updatedData = { ...prevData, [fieldName]: value };
            // Save to localStorage
            localStorage.setItem('Local_formData', JSON.stringify(updatedData));
            console.log(updatedData);
            return updatedData;
        });
        setInputError((prevValues) => ({
            ...prevValues,
            [fieldName]: '',
        }));
    };

    //PICKUP CITY
    useEffect(() => {
        fetchCities();
    }, []);

    const [Pickupoptions, setPickupOptions] = useState<PickupOption[]>([]);
    const [Pickupcity, setpickupcity] = useState('');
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
    const handlePickupChange = (selectedOption: SingleValue<PickupOption>, fieldName: string) => {
        if (selectedOption) {
            const updatedFormData = {
                ...formData,
                pickupCity: selectedOption.value,
                [fieldName]: selectedOption.value,
                taxiType: '', // Reset taxiType
                packages: '', // Reset packages
            };

            setFormData(updatedFormData);
            localStorage.setItem('Local_formData', JSON.stringify(updatedFormData));

            setpickupcity(selectedOption.label);

            // Only update City_name in formData once
            setFormData((prev) => ({
                ...prev,
                City_name: selectedOption.label,
            }));

            clearErrors(fieldName);
            setInputError((prevErrors) => ({
                ...prevErrors,
                [fieldName]: '',
            }));
        } else {
            const updatedFormData = {
                ...formData,
                pickupCity: '',
                packages: '',
            };
            setFormData(updatedFormData);
            localStorage.setItem('Local_formData', JSON.stringify(updatedFormData));
        }
    };

    //Taxi type
    const [taxiType, setTaxiType] = useState<TaxiType[]>([]);
    const [selectedTaxiName, setSelectedTaxiName] = useState('');
    useEffect(() => {
        fetchTaxiType();
    }, []);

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
    const handleInputChange = async (fieldName: keyof InputState, value: any) => {
        setFormData((prevData) => {
            const updatedData = { ...prevData, [fieldName]: value };
            // Save to localStorage
            localStorage.setItem('Local_formData', JSON.stringify(updatedData));
            return updatedData;
        });

        setInputError((prevValues) => ({ ...prevValues, [fieldName]: '' }));
        if (fieldName === 'taxiType') {
            const selectedTaxi = taxiType.find((taxi) => taxi.id === value);
            setSelectedTaxiName(selectedTaxi ? selectedTaxi.name : '');
            handleInputChange('Taxi_name', selectedTaxi?.name);
        }

        try {
            if (fieldName === 'pickupCity' || fieldName === 'taxiType') {
                const newPickupCity = fieldName === 'pickupCity' ? value : formData.pickupCity;
                const newTaxiType = fieldName === 'taxiType' ? value : formData.taxiType;

                // Check if both pickupCity2 and taxiType2 are selected
                if (newPickupCity && newTaxiType) {
                    fetchPackageData(newPickupCity, newTaxiType);
                } else {
                    // console.log('Please select both pickupCity2 and taxiType2');
                    // Handle case where one or both fields are not selected
                }
            }
        } catch (error) {
            console.error('Error fetching:', error);
        }
    };
    const fetchPackageData = async (pickupCity: string, taxiType: string) => {
        try {
            if (access_token && admin_id && user_type) {
                const tour_type = '1';
                const formData = new URLSearchParams();
                formData.append('city_id', pickupCity);
                formData.append('taxi_type_id', taxiType);
                formData.append('tour_type', tour_type);
                formData.append('admin_id', admin_id);
                formData.append('user_type', user_type);
                formData.append('access_token', access_token);

                const response = await fetch(`${API_BASE_URL}/employee/getRateByCityAndTaxi`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    body: formData.toString(),
                });

                const data = await response.json();

                if (data.success === '1') {
                    setPackage(data.response.Pkages);
                } else {
                    setPackage([]);
                    await showAlert(1);
                }

                if (!response.ok) {
                    throw new Error('Failed to fetch data from API');
                }
            } else {
                console.error('Access token or required data is missing');
            }
        } catch (error) {
            console.error('Error fetching packages:', error);
        }
    };
    //OnPage load show the field data
    useEffect(() => {
        const storedFormData = localStorage.getItem('Local_formData');
        if (storedFormData) {
            const parsedData = JSON.parse(storedFormData);
            setFormData(parsedData); // restore form data in state

            const { pickupCity, taxiType } = parsedData;

            if (pickupCity && taxiType) {
                fetchPackageData(pickupCity, taxiType);
            }
        }
    }, []);

    //PICKUP LOCATION
    const handleSelectPickuplocation = (fieldName: keyof InputState, place: google.maps.places.PlaceResult) => {
        // console.log('handleSelect called with place:', place); // Check what place contains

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
        // setPickupLocation(formattedAddress);

        if (fieldName === 'pickupLocation') {
            setFormData((prevState) => ({
                ...prevState,
                pickupLocation: formattedAddress,
            }));
        } else {
            setFormData((prevState) => ({
                ...prevState,
                [fieldName]: formattedAddress,
            }));
        }

        setInputError((prevState) => ({
            ...prevState,
            [fieldName]: '',
        }));
    };

    //DROP LOCATION
    const handleSelectDroplocation = (fieldName: keyof InputState, place: google.maps.places.PlaceResult) => {
        // console.log('handleSelect called with place:', place); // Check what place contains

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
        // setPickupLocation(formattedAddress);

        if (fieldName === 'droplocation') {
            setFormData((prevState) => ({
                ...prevState,
                pickupLocation: formattedAddress || 'NA',
            }));
        } else {
            setFormData((prevState) => ({
                ...prevState,
                [fieldName]: formattedAddress || 'NA',
            }));
        }
    };

    //PACKAGE
    const [selectedPackageName, setselectedpackagename] = useState('');
    const handleselectedPackage = (e: any) => {
        const selectedId = e.target.value;
        // setSelectedPackage(selectedId);
        const selectedPackage = packages.find((pkg) => pkg.id === selectedId);

        // Set the package name if a valid package is selected
        setselectedpackagename(selectedPackage ? selectedPackage.package_name : '');
        handleInputChange('package_name', selectedPackage?.package_name);
        setFormData((prevValues) => ({
            ...prevValues,
            packages: selectedId,
        }));

        if (InputError.packages) {
            setInputError((prevErrors) => ({
                ...prevErrors,
                packages: '',
            }));
        }
    };

    //PICKUPDATE
    // const getCurrentDateTime = () => {
    //     return new Date().toISOString(); // Assuming you want the current date and time in ISO format
    // };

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

            const formattedDate = date;
            handleInputChange('pickupDateTime', formattedDate.toString());
            field.onChange(formattedDate.toString());

            // Clear the pickupDateTime error when a valid date is selected
            setInputError((prevErrors) => ({ ...prevErrors, pickupDateTime: '' }));
        }
    };

    const calculateMinDate = () => {
        const storedDateStr = localStorage.getItem('Journey_Date');

        // if (storedDateStr) {
        //     const storedDate = new Date(storedDateStr);
        //     const plusOneHour = new Date(storedDate.getTime() + 60 * 60 * 1000);
        //     return plusOneHour;
        // } else {
        return new Date().toISOString(); // Default to now if nothing stored
        // }
    };

    //Handleclear
    const handleClear = () => {
        setPreviewModal(false);
    };

    //Date format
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

    //Styling of SELECT
    const selectStyles = {
        option: (styles: any, { isSelected }: any) => ({
            ...styles,
            fontSize: 10,
            color: isSelected ? 'black' : 'black',
            backgroundColor: isSelected ? 'lightgray' : 'white',
        }),
        singleValue: (styles: any) => ({
            ...styles,
            fontSize: 10,
            color: Isdisabled ? 'gray' : 'black',
        }),
    };

    const formatForApi = (dateString: string) => {
        // Moment parsing and formatting to match the API's required format
        return moment(dateString, 'DD-MM-YYYY hh:mm A').format('YYYY-MM-DD HH:mm');
    };

    //Disable the Autocomplete field
    const pickupRef = useRef<HTMLInputElement | null>(null);
    const dropRef = useRef<HTMLInputElement | null>(null);

    // Disable the inputs when Isdisabled is true
    useEffect(() => {
        if (pickupRef.current) {
            pickupRef.current.disabled = Isdisabled;
        }
        if (dropRef.current) {
            dropRef.current.disabled = Isdisabled;
        }
    }, [Isdisabled]);
    return (
        <>
            <div className="mb-5">
                <Transition appear show={Previewmodal} as={Fragment}>
                    <Dialog as="div" open={Previewmodal} onClose={() => {}}>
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
                                                        {/* {Employee_admin_id && (
                                                                    <tr>
                                                                        <td className='mb-2 mr-2 preview text-xs title'> Select Booking Reason </td>
                                                                        <td className='mb-2 mr-2 preview text-xs'>{inputValues.selectReason}</td>
                                                                    </tr>
                                                                )} */}
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Pickup city</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{Pickupcity || formData.City_name}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Taxi Type </td>
                                                            <td className="mb-2 mr-2 preview text-xs">{selectedTaxiName || formData.Taxi_name}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Pickup Location</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{formData.pickupLocation}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Drop Location</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{formData.dropLocation || 'NA'}</td>
                                                        </tr>
                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Pickup Date | Time</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{formatDatePreivew(formData.pickupDateTime)}</td>
                                                        </tr>

                                                        <tr>
                                                            <td className="mb-2 mr-2 preview text-xs title">Selected Package</td>
                                                            <td className="mb-2 mr-2 preview text-xs">{selectedPackageName || formData.package_name}</td>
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
                                                <button
                                                    type="button"
                                                    className="btn btn-success button_color test2"
                                                    onClick={() => {
                                                        handleSave(), localStorage.removeItem('formData');
                                                    }}
                                                    // disabled={buttonDisabled}
                                                >
                                                    Add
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
            <div className="p-2">
                <div className="bg-white space-y-2">
                    <div className="grid lg:grid-cols-3 gap-1">
                        {/* Pickup City */}
                        <div className="flex flex-row items-center w-full gap-1 mt-2">
                            <label className="w-1/4">
                                Pickup City<span className="text-red-500">*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <Select
                                    id="pickupCity"
                                    className="Select  input-length "
                                    // {...register('pickupCity', { required: 'Select the Pickup location' })}
                                    value={Pickupoptions.find((option) => option.value === formData.pickupCity)}
                                    onChange={(selectedOption: any) => {
                                        handlePickupChange(selectedOption, 'pickupCity');
                                        // field.onChange(selectedOption);
                                        // clearErrors('pickupCity');
                                    }}
                                    options={Pickupoptions}
                                    isClearable
                                    placeholder="--Select--"
                                    classNamePrefix="select"
                                    menuPlacement="auto"
                                    styles={selectStyles}
                                    isDisabled={Isdisabled}
                                />
                                {InputError.pickupCity && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0">{InputError.pickupCity}</div>}
                            </div>
                        </div>

                        <div className="flex flex-row items-center w-full gap-1 mt-2">
                            <label className="w-1/4">
                                Taxi Type<span className="text-red-500">*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <select
                                    id="ctnSelect1"
                                    className={`form-select input-length ${Isdisabled ? 'bg-gray-100 text-gray-500' : ''}`}
                                    value={formData.taxiType}
                                    // onChange={(e) => handleInputChange('taxiType', e.target.value)}
                                    onChange={(e) => {
                                        handleInputChange('taxiType', e.target.value);
                                        setFormData((prevFormData) => ({
                                            ...prevFormData,
                                            packages: '', // Reset packages when taxiType changes
                                        }));
                                    }}
                                    // onBlur={() => handleInputBlur('taxiType')}
                                    onInput={(e) => handle}
                                    disabled={Isdisabled}
                                >
                                    <option value="">--Select--</option>
                                    {taxiType.length > 0 &&
                                        taxiType.map((Taxi) => (
                                            <option key={Taxi.id} value={Taxi.id}>
                                                {Taxi.name}
                                            </option>
                                        ))}
                                </select>

                                {InputError.taxiType && <div className="error sm:pl-[calc(-1%+0.3rem)] pl-0">{InputError.taxiType}</div>}
                            </div>
                        </div>

                        <div className="flex flex-row items-center w-full gap-1 mt-2">
                            <label className="w-1/4">
                                Select Package<span className="text-red-500">*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <select
                                    id="ctnSelect1"
                                    className={`form-select input-length ${Isdisabled ? 'bg-gray-100 text-gray-500' : ''}`}
                                    value={formData.packages}
                                    onChange={(e) => {
                                        handleselectedPackage(e);
                                    }}
                                    disabled={Isdisabled}
                                >
                                    <option value="">--Select--</option>
                                    {packages.map((pkg) => (
                                        <option key={pkg.id} value={pkg.id}>
                                            {pkg.package_name}
                                        </option>
                                    ))}
                                </select>
                                {InputError.packages && <div className="error sm:pl-[calc(-1%+0.3rem)] pl-0">{InputError.packages}</div>}
                            </div>
                        </div>

                        <div className="flex flex-row items-center w-full gap-1 mt-2">
                            <label className="w-1/4">
                                Pickup Location<span className="text-red-500">*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <ReactGoogleAutocomplete
                                    apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                    language="en"
                                    className={`form-input input-length ${Isdisabled ? 'bg-gray-100 text-gray-500' : ''}`}
                                    id="PickupLocation"
                                    defaultValue={formData.pickupLocation}
                                    onPlaceSelected={(place) => handleSelectPickuplocation('pickupLocation', place)}
                                    options={{
                                        types: ['geocode'],
                                        componentRestrictions: { country: 'in' },
                                    }}
                                    // isSearchable={true}
                                    ref={pickupRef}
                                />
                                {InputError.pickupLocation && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0">{InputError.pickupLocation}</div>}
                            </div>
                        </div>

                        <div className="flex flex-row items-center w-full gap-1 mt-2">
                            <label className="w-1/4">Drop Location</label>
                            <div className="sm:flex-row flex-col center w-full">
                                <ReactGoogleAutocomplete
                                    apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                    language="en"
                                    id="dropLocation"
                                    className={`form-input input-length ${Isdisabled ? 'bg-gray-100 text-gray-500' : ''}`}
                                    defaultValue={formData.dropLocation}
                                    onPlaceSelected={(place) => handleSelectDroplocation('dropLocation', place)}
                                    options={{
                                        types: ['geocode'],
                                        componentRestrictions: { country: 'in' },
                                    }}
                                    // isSearchable={true}
                                    ref={dropRef}
                                />
                            </div>
                        </div>

                        <div className="flex flex-row items-center w-full gap-1 mt-2">
                            <label className="w-1/4">
                                Pickup Date | Time<span className="text-red-500">*</span>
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
                                                    minDate: calculateMinDate(),
                                                    onChange: (dates, dateStr, instance) => onDateChange(dates, dateStr, instance, field),
                                                }}
                                                value={value || formData.pickupDateTime} // Set value once
                                                placeholder="DD-MM-YYYY"
                                                className={`form-input input-length ${Isdisabled ? 'bg-gray-100 text-gray-500' : ''}`}
                                                onChange={onChange}
                                                onBlur={onBlur}
                                                name={name}
                                                ref={ref}
                                                disabled={Isdisabled}
                                            />
                                        );
                                    }}
                                />
                                {InputError.pickupDateTime && <div className="error sm:pl-[calc(-1%+0.3rem)] pl-0">{InputError.pickupDateTime}</div>}
                            </div>
                        </div>
                        <div className="flex flex-row items-center w-full gap-1 mt-2">
                            <label htmlFor="horizontalEmail" className="w-1/4 ">
                                Remark<span className="text-red-500">*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <div className="autocomplete-container" style={{ position: 'relative' }}>
                                    <input
                                        id="Remark"
                                        type="text"
                                        placeholder="Remark"
                                        className={`form-input input-length ${Isdisabled ? 'bg-gray-100 text-gray-500' : ''}`}
                                        value={formData.remark || ''}
                                        {...register('remark', { required: 'Enter the preferred Bus' })}
                                        onChange={(e) => {
                                            const value = e.target.value;
                                            const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                                            handleInputChange('remark', alphanumericValue);
                                            clearErrors('remark');
                                        }}
                                        autoComplete="off"
                                        disabled={Isdisabled}
                                    />
                                </div>
                                {InputError.remark && <div className="error sm:pl-[calc(-1%+0.5rem)] pl-0">{InputError.remark}</div>}
                            </div>
                        </div>
                    </div>
                    {Isedit && !Showadd && (
                        <div className="flex justify-end mt-1">
                            <button
                                type="button"
                                onClick={() => {
                                    setIsdisabled(false), Setshowadd(true);
                                }}
                                className="btn btn-primary button_color text-white px-4 py-2 rounded"
                            >
                                Edit
                            </button>
                        </div>
                    )}

                    {/* Buttons */}
                    {Showadd && (
                        <div className="flex justify-end mt-1">
                            <button type="button" onClick={validation} className="btn btn-primary button_color text-white px-4 py-2 rounded">
                                Add
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
});

export default LocalForm;
