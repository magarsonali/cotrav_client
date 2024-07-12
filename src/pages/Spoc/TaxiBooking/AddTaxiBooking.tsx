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
import Select, { ActionMeta, SingleValue } from 'react-select';

interface InputState {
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
    // dropLocation: string;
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
interface Prediction {
    description: string;
    place_id: string;
}
interface AssessmentOption {
    value: string;
    label: string;
  }
interface codeOption{
    value:string;
    label:string;
}
interface PickupCityOption{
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
    const {
        register,
        handleSubmit,
        formState: { errors },
        clearErrors,
        control,
    } = useForm();
    const has_auth_level = localStorage.getItem('has_auth_level') == '1';
    const has_auth_level2 = localStorage.getItem('has_auth_level') == '0';
    // const has_single_employee = localStorage.getItem('has_single_employee') == '0';

    const [hasSingleEmployee, setHasSingleEmployee] = useState<number | null>(null);
    useEffect(() => {
        const value = localStorage.getItem('has_single_employee');
        setHasSingleEmployee(value !== null ? Number(value) : null);
    }, []);
    const [pickupLocation, setPickupLocation] = useState<string>('');
    // const [city, setCity] = useState<string>('');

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

        setPickupLocation(place.formatted_address || '');
        // setCity(city);
    };
    const [dropLocation, setDropLocation] = useState<string>('');
    // const [city, setCity] = useState<string>('');

    const handleSelect3 = (field: string, place: google.maps.places.PlaceResult) => {
        console.log('Selected place:', place);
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

        setDropLocation(place.formatted_address || '');
        // setCity(city);
    };

    const [pickUpLocation2, setPickupLocation2] = useState<string>('');
    // const [city, setCity] = useState<string>('');

    const handleSelect2 = (field: string, place: google.maps.places.PlaceResult) => {
        console.log('Selected place:', place);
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

        setPickupLocation2(place.formatted_address || '');
        // setCity(city);
    };
    const [selectedPackage, setSelectedPackage] = useState('');
    const [selectedPackage2, setSelectedPackage2] = useState('');

    const handleselected = (e: any) => {
        setSelectedPackage(e);
        // console.log(selectedPackage);
    };
    const handleselected2 = (e: any) => {
        setSelectedPackage2(e);
        // console.log(selectedPackage);
    };
    // Function to handle change in the number of employees dropdown

    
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

        bookingReason2: '',
        numberOfEmployees2: '',
        employee2: '',
        // dropLocation: '',
        numberOfDays2: '',
        assessment_code2: '',
        assessment_city2: '',
    });

    // const [errors, setErrors] = useState({
    //     pickupCity: '',
    //     pickupLocation: '',
    //     pickupDateTime: '',
    //     taxiType: '',
    //     assessment_code: '',
    //     assessment_city: '',
    //     suggestedPackage: '',
    //     selectedPackage: '',
    //     assessmentCode: '',
    //     assessmentCity: '',
    //     bookingReason: '',
    //     numberOfEmployees: '',
    //     employee: '',
    //     dropLocation: '',
    //     numberOfDays: '',

    //     pickupCity2: '',
    //     pickupLocation2: '',
    //     pickupDateTime2: '',
    //     taxiType2: '',
    //     suggestedPackage2: '',
    //     selectedPackage2: '',
    //     assessmentCode2: '',
    //     assessmentCity2: '',
    //     bookingReason2: '',
    //     numberOfEmployees2: '',
    //     employee2: '',
    //     // dropLocation2: '',
    //     numberOfDays2: '',
    //     assessment_code2: '',
    //     assessment_city2: '',
    // });

    // Function to handle input field change
    const handle = (fieldName: keyof InputState, value: string) => {
        setInputValues((prevValues) => ({
            ...prevValues,
            [fieldName]: value,
        }));
    };

    const [contactNumber, setContactNumber] = useState('');
    const [emperror, setempError] = useState('')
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
const validateContactNumber = (value:any) => {
    if (value.length !== 10) {
      setempError('Contact number should be exactly 10 digits');
      return false;
    }else{
        setempError('');
        return true;
    }
    
  };

 

//Validation for Id proof
  const [idCardNumberError, setIdCardNumberError] = useState<string>('');
  const [maxLength, setMaxLength] =useState(Infinity);
  
  const handleValidSubmit = () => {
  //   event.preventDefault();
    const isValid = employeeDetails.every((employee, index) => {
      const idProofType =  (employeeDetails[index] as Employee)?.id_proof_type;
      const idCardNumber = (employeeDetails[index] as Employee)?.id_proof_no;
      let errorMessage = '';
  
      if (!idProofType) {
        errorMessage = 'Please select an ID proof type';
      } else if (!idCardNumber) {
        errorMessage = 'Please enter an ID card number';
      } else {
        switch (idProofType) {
          case 'Adhar Card':
            if (idCardNumber.length!== 12) {
              errorMessage = 'Adhar card number must be 12 digits';
            }
            else if(!/^[0-9]{12}$/.test(idCardNumber)){
              errorMessage = 'Please enter the ADHAR CARD no. in proper format. ';
            }
            setMaxLength(12);
            break;
          case 'Pan Card':
            if (idCardNumber.length!== 10) {
              errorMessage = 'Pan card number must be 10 characters';
            }
            else if(!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(idCardNumber)){
              errorMessage = 'Please enter the PAN CARD no. in proper format. ';
            }
            setMaxLength(10);
            break;
          case 'Voter ID':
            if (idCardNumber.length!== 10) {
              errorMessage = 'Voter ID number must be 10 digits';
            }
            else if(!/^[A-Z]{3}[0-9]{7}$/.test(idCardNumber)){
              errorMessage = 'Please enter the VOTER ID no. in proper format. ';
            }
            setMaxLength(10);
            break;
          case 'Driving License':
            if (idCardNumber.length < 6 || idCardNumber.length > 15) {
              errorMessage = 'Driving license number must be between 6 and 15 characters';
            }
            else if( /^[A-Z]{2}[0-9]{2}[0-9]{11}$/.test(idCardNumber)){
              errorMessage = 'Please enter the DRIVING LICENSE no. in proper format. ';
            }
            setMaxLength(15);
            break;
          default:
            errorMessage = 'Select ID proof type';
        }
      }
  
      if (errorMessage) {
        setIdCardNumberError(errorMessage);
        return false;
      } else {
          setIdCardNumberError(''); // Clear the error message
          return true;
        }
  
  
    });
  return isValid;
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

    const [cities, setCities] = useState<City[]>([]);
    const [taxiType, setTaxiType] = useState<Taxi[]>([]);
    const [employee, setEmployee] = useState<Employee[]>([]);
    const [code, setCode] = useState<Assessment[]>([]);
    const [asseCity, setAsseCity] = useState<Assessment_city[]>([]);
    const [packages2, setPackage2] = useState<Package[]>([]);
    const [employeeOptions, setEmployeeOptions] = useState<number[]>([]);
    const [employeeOptions2, setEmployeeOptions2] = useState<number[]>([]);
    const [errorvalidMessage, setvalidErrorMessage] = useState('');
    const onSubmit = async () => {
        // event.preventDefault();
        // console.log('hello');
        const isContactValid = validateContactNumber(contactNumber);
        const isIdProofValid = handleValidSubmit();
      
        if (!isContactValid || !isIdProofValid) {
          setErrorMessage('Please fix the errors before submitting the form.');
          return;
        }
        try {
            if (hasSingleEmployee === 0) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const tour_type = '1';
                    const formData = new URLSearchParams();
                    formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('access_token', access_token);
                    formData.append('admin_id', admin_id);
                    formData.append('user_type', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('tour_type', tour_type);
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
                        customClass:'sweet-alerts',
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
                   
                       
                        if (response.ok && data.success === "1") {
                           
                            const message = data.response.Message;
                
                           
                            navigate('/Spoc/Taxi', { state: { message } });
                    }else {
                        const message2 = data.error;
                        console.log(message2);
            
                       
                        navigate('/Spoc/Taxi', { state: { message2 } });
                    }
                }
            }
            } else if (access_token && admin_id && subgroup_id && group_id && user_type) {
                const tour_type = '1';

                // const user_type  ='userRole';
                const hasSingleEmployee='1';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('has_single_employee', hasSingleEmployee);
                formData.append('admin_id', admin_id);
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
                    customClass:'sweet-alerts',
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
                if (response.ok && data.success === "1") {
                           
                    const message = data.response.Message;
        
                   
                    navigate('/Spoc/Taxi', { state: { message } });
                } else {
                    const message2 = data.error;
        
                   
                    navigate('/Spoc/Taxi', { state: { message2 } });
                }
            }
        }
        } catch (error) {
            console.error('Error adding booking:', error);
        }
    };

    const onSubmit2 = async () => {
        // e.preventDefault();
        const isContactValid = validateContactNumber(contactNumber);
        const isIdProofValid = handleValidSubmit();
      
        if (!isContactValid || !isIdProofValid) {
          setErrorMessage('Please fix the errors before submitting the form.');
          return;
        }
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
                        customClass:'sweet-alerts',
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
                    if (response.ok && data.success === "1") {
                           
                        const message = data.response.Message;
            
                       
                        navigate('/Spoc/Taxi', { state: { message } });
                    } else {
                        const message2 = data.error;
            
                       
                        navigate('/Spoc/Taxi', { state: { message2 } });
                    }
                }
            }
            } else if (access_token && admin_id && subgroup_id && group_id && user_type) {
                const tour_type = '2';

                // const user_type  ='userRole';
                const hasSingleEmployee ='1';
                const formData = new URLSearchParams();
                formData.append('access_token', access_token);
                formData.append('has_single_employee', hasSingleEmployee);
                formData.append('admin_id', admin_id);
                formData.append('user_type', user_type);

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
                    customClass:'sweet-alerts ',
                    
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
                if (response.ok && data.success === "1") {
                           
                    const message = data.response.Message;
        
                   
                    navigate('/Spoc/Taxi', { state: { message } });
                } else {
                    const message2 = data.error;
        
                   
                    navigate('/Spoc/Taxi', { state: { message2 } });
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
            setPreviousSelections(new Array(num).fill(null));
            return updatedDetails;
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
    const [employeeDetails2, setEmployeeDetails2] = useState<Array<Employee | {}>>([]);
    const [selectedEmployees2, setSelectedEmployees2] = useState<Set<string>>(new Set());
  const [previousSelections2, setPreviousSelections2] = useState<Array<string | null>>([]);
  const [errorMessage2, setErrorMessage2] = useState<string | null>(null);
  const handleNumberOfEmployeesChange2 = (value: any) => {
      const num = parseInt(value, 10);
      setNumberOfEmployees2(num);
      setEmployeeDetails2((prevDetails) => {
          const updatedDetails = new Array(num).fill({}).map((_, index) => prevDetails[index] || {});
          setPreviousSelections2(new Array(num).fill(null));
          return updatedDetails;
      });
  };

  const handleEvent2 = (employeeIndex: number, people_name: string) => {
      if (selectedEmployees2.has(people_name) && previousSelections2[employeeIndex] !== people_name) {
          setErrorMessage2('Select another employee');
          return;
      } else {
          setErrorMessage2(null);
      }

      const selectedEmployee = employee.find((emp) => emp.people_name === people_name) || {};

      setEmployeeDetails2((prevDetails) => {
          const updatedDetails = [...prevDetails];
          updatedDetails[employeeIndex] = { ...updatedDetails[employeeIndex], ...selectedEmployee };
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

          const updatedSelections = [...previousSelections2];
          updatedSelections[employeeIndex] = people_name;
          setPreviousSelections2(updatedSelections);

          return updatedSelected;
      });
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
  };

    useEffect(() => {
        fetchCities();
    }, []);

    // Function to fetch cities
    const [pickupoption, setPickupOption] = useState<PickupCityOption[]>([]);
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
                const formatted :PickupCityOption[] =data.response.Cities.map((city: any) =>({
                    key: city.id,
                    value: city.id ,
                    label: city.name ,
                }));
                setPickupOption(formatted);
                // console.log(data2);
                // setCities(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching cities:', error);
        }
    };
    const handlepickupChange1 = (selectedOption: SingleValue<PickupCityOption>, fieldName:string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, pickupCity: selectedOption.value });
          } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, pickupCity: '' });
          }
    };
    const handlepickupChange2 = (selectedOption: SingleValue<PickupCityOption>, fieldName:string) => {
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

    // Function to fetch employee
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
                const formatted :codeOption[] =data.response.AssCodes.map((Assessment: any) =>({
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
    const handleCodeChange1 = (selectedOption: SingleValue<codeOption>, fieldName:string) => {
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

    // Function to fetch cities
    const [options, setOptions] = useState<AssessmentOption[]>([])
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
    const handleAssCityChange1 = (selectedOption: SingleValue<AssessmentOption>, fieldName:string) => {
        if (selectedOption) {
            setInputValues({ ...inputValues, assessment_city: selectedOption.value });
          } else {
            // Handle the case when the selection is cleared
            setInputValues({ ...inputValues, assessment_city: '' });
          }
    };
    const handleAssCityChange2 = (selectedOption: SingleValue<AssessmentOption>, fieldName:string) => {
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

        // Fetch data when pickupCity or taxiType changes
        try {
            if (fieldName === 'pickupCity' || fieldName === 'taxiType') {
                if (access_token && admin_id) {
                    const user_type = 'spoc';

                    const tour_type = '1';
                    const formData = new URLSearchParams();
                    formData.append('city_id', fieldName === 'pickupCity' ? value : inputValues.pickupCity);
                    formData.append('taxi_type_id', fieldName === 'taxiType' ? value : inputValues.taxiType);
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
             }
    const currentDateTime = getCurrentDateTime();
    
  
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
                            <form className="space-y-0.5 p-5 " onSubmit={handleSubmit(onSubmit)}>
                                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Pickup City<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                        <Controller
                                        name="pickupCity"
                                        control={control}
                                        rules={{ required: 'Select the Pickup City' }}
                                        render={({ field }) => (
                                        <Select
                                            id="pickupCity"
                                            className="Select input text-white-dark"
                                            value={pickupoption.find(option => option.value === inputValues.pickupCity) }
                                            // {...register('pickupCity', { required: 'Enter the Pickup City' })}
                                            onChange={(selectedOption)=>{handlepickupChange1(selectedOption,'pickupCity'),field.onChange(selectedOption);clearErrors('pickupCity')}}
                                            options={pickupoption}
                                            isClearable
                                            placeholder="--Select--"
                                            classNamePrefix="select"
                                            
                                            styles={selectStyles}
                                            />
                                        )}
                                        />
                                               {errors.pickupCity && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.pickupCity.message)}</p>}
                                            {/* <select
                                                id="pickupCity"
                                                className="form-select text-white-dark"
                                                value={inputValues.pickupCity}
                                                //  {...register('pickupCity', { required: '  required' })}
                                                onChange={(e) => handle('pickupCity', e.target.value)}
                                                // onBlur={() => handleInputBlur('pickupCity')}
                                                // onChange={(e)=> handle}
                                                required
                                            >
                                                <option value="">Select a city</option>
                                                {cities.length > 0 &&
                                                    cities.map((city) => (
                                                        <option key={city.id} value={city.id}>
                                                            {city.name}
                                                        </option>
                                                    ))}
                                            </select> */}
                                            {/* {errors.pickupCity && <p>{String(errors.pickupCity.message)}</p>} */}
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
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Pickup Location<span>*</span>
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
                                                onPlaceSelected={(place) => {handleSelect('pickupLocation', place);field.onChange(place)}}
                                                // {...register('pickupLocation', { required: 'Enter the Pickup Location' })}
                                                options={{
                                                    types: ['(cities)'],
                                                    componentRestrictions: { country: 'in' },
                                                }}
                                                onChange={()=>clearErrors('pickupLocation')}
                                            />
                                            )}
                                            />
                                             {errors.pickupLocation && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.pickupLocation.message)}</p>}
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
                                            <input
                                                id="pickupDateTime"
                                                type="datetime-local"
                                                placeholder="Pickup DateTime"
                                                className="form-input"
                                                value={inputValues.pickupDateTime}
                                                {...register('pickupDateTime', { required: 'Choose the Pickup Date' })}
                                                onChange={(e) => {handleInputChange('pickupDateTime', e.target.value);clearErrors('pickupDateTime')}}
                                                min={currentDateTime}
                                                // onBlur={() => handleInputBlur('pickupDateTime')}
                                                
                                            />
                                               {errors.pickupDateTime && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.pickupDateTime.message)}</p>}
                                            {/* <div className="error test2 text-danger">{errors.pickupDateTime}</div> */}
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
                                                // {...register('package_name', { required: '' })}  
                                                onChange={(e) => handleInputChange('suggestedPackage', e.target.value)}
                                                // onBlur={() => handleInputBlur('suggestedPackage')}
                                            
                                            />
                                               {/* {errors.package_name && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.package_name.message)}</p>} */}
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
                                                {...register('taxiType', { required: 'Select the Taxi Type' })}
                                                onChange={(e) => {handleInputChange('taxiType', e.target.value);clearErrors('taxiType')}}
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
                                            {errors.taxiType && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.taxiType.message)}</p>}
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
                                                {...register('package_name', { required: 'Select the Package' })}
                                                onChange={(e) => {handleselected(e.target.value);clearErrors('package_name')}}
                                                // onBlur={() => handleInputBlur('selectedPackage')}
                                                
                                            >
                                                <option value="">--Select--</option>
                                                {packages.map((pkg) => (
                                                    <option key={pkg.id} value={pkg.id}>
                                                        {pkg.package_name}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.package_name && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.package_name.message)}</p>}
                                        </div>
                                    </div>
                                </div>
                                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Assessment Code<span>*</span>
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
                                            value={codeoptions.find(option => option.value === inputValues.assessment_code) }
                                            // {...register('assessment_code', { required: 'Select the Assessment Code' })}
                                            onChange={(selectedOption)=>{handleCodeChange1(selectedOption,'assessment_code');clearErrors('assessment_code');field.onChange(selectedOption)}}
                                            options={codeoptions}
                                            isClearable
                                            placeholder="--Select--"
                                            classNamePrefix="select"
                                            
                                            styles={selectStyles}
                                            />
                                            )}
                                            />
                                               {errors.assessment_code && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.assessment_code.message)}</p>}
                                            {/* <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                value={inputValues.assessment_code}
                                                onChange={(e) => handleInputChange('assessment_code', e.target.value)}
                                                // onBlur={() => handleInputBlur('assessment_code')}
                                                required
                                            >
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
                                                onChange={(e) => {handleInputChange('bookingReason', e.target.value);clearErrors('bookingReason')}}
                                                // onBlur={() => handleInputBlur('bookingReason')}
                                            
                                            />
                                               {errors.bookingReason && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.bookingReason.message)}</p>}
                                        </div>
                                    </div>
                                   
                                </div>

                               

                                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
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
                                            value={options.find(option => option.value === inputValues.assessment_city) }
                                            // {...register('assessment_city', { required: 'Select the Assessment City' })}
                                            onChange={(selectedOption)=>{handleAssCityChange1(selectedOption,'assessment_city');field.onChange(selectedOption);clearErrors('assessment_city')}}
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
                                                value={inputValues.assessment_city}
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
                                </div>

                                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                                    
                                    {hasSingleEmployee === 0  && (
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
                                        <br></br>
                                        <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                                            {[...Array(numberOfEmployees)].map((_, index) => (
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
                                                            {...register('people_name', { required: 'Select the Employee' })}
                                                            onChange={(e) => {handleEvent(index, e.target.value);clearErrors('people_name')}}
                                                            
                                                        >
                                                            <option value="">--Select--</option>
                                                            {employee.map((emp) => (
                                            <option
                                                key={emp.people_cid}
                                                value={emp.people_name}
                                                className={selectedEmployees.has(emp.people_name) && (employeeDetails[index] as Employee)?.people_name !== emp.people_name ? 'option-faded' : 'option-dark'}
                                                disabled={selectedEmployees.has(emp.people_name) && (employeeDetails[index] as Employee)?.people_name !== emp.people_name}
                                            >
                                                {emp.people_name} | {emp.people_cid}
                                            </option>
                                        ))}
                                                        </select>
                                                        {(employeeDetails[index] as Employee)?.people_name === '' && errors.people_name && (
                                                        <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.people_name.message)}</p>
                                                        )}
                                                        {errors.people_name && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.people_name.message)}</p>}
                                                        </div>
                                                        <div className="sm:flex-row flex-col center w-full">
                                                            <input
                                                                id={`contact_number${index + 1}`}
                                                                type="text"
                                                                placeholder="Contact Number"
                                                                className="form-input"
                                                                value={(employeeDetails[index] as Employee)?.people_contact || ''}
                                                                {...register('people_contact', { required: 'Enter the Contact No.',validate:validateContactNumber })}
                                                                onChange={(e) => { handleChange(index, 'people_contact', e.target.value); setContactNumber(e.target.value);clearErrors('people_contact') }}
                                                                onKeyPress={handleKeypress}
                                                                
                                                            />
                                                             {(employeeDetails[index] as Employee)?.people_contact === '' && errors.people_contact && (
                                                            <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.people_contact.message)}</p>
                                                            )}
                                                              {emperror && (
                                                                    <div style={{ color: 'red', fontSize: '10px' }}>{emperror}</div>
                                                                )}
                                                                   {/* {errors.people_contact && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.people_contact.message)}</p>} */}
                                                        </div>
                                                        {/* <div className="error test2 text-danger">{errors.employee}</div> */}
                                                    </div>
                                                </div>
                                            ))}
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
                        <Tab.Panel>
                            <form className="space-y-0.5 p-5 " onSubmit={handleSubmit(onSubmit2)}>
                                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Pickup City<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                        <Controller
                                        name="pickupCity2"
                                        control={control}
                                        rules={{ required: 'Select the Pickup City' }}
                                        render={({ field }) => (
                                        <Select
                                            id="pickupCity2"
                                            className="Select input text-white-dark"
                                            value={pickupoption.find(option => option.value === inputValues.pickupCity2) }
                                            onChange={(selectedOption)=>{handlepickupChange2(selectedOption,'pickupCity2');clearErrors('pickupCity2');field.onChange(selectedOption)}}
                                            options={pickupoption}
                                            isClearable
                                            placeholder="--Select--"
                                            classNamePrefix="select"
                                            
                                            styles={selectStyles}
                                            />
                                        )}
                                        />
                                            {errors.pickupCity2 && (
                                    <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.pickupCity2.message)}</p>
                                    )}
                                            {/* <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                value={inputValues.pickupCity2}
                                                onChange={(e) => handleInputChange('pickupCity2', e.target.value)}
                                                // onBlur={() => handleInputBlur('pickupCity2')}
                                                required
                                            >
                                                <option value="">Select a city</option>
                                                {cities.length > 0 &&
                                                    cities.map((city) => (
                                                        <option key={city.id} value={city.id}>
                                                            {city.name}
                                                        </option>
                                                    ))}
                                            </select> */}
                                        </div>
                                    </div>

                                   <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Number Of Days<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <input
                                                id="numberOfDays2"
                                                type="number"
                                                placeholder="No Of Days"
                                                className="form-input"
                                                value={inputValues.numberOfDays2}
                                                {...register('numberOfDays2', { required: 'Enter the Number of days' })}
                                                onChange={(e) => {handleInputChange('numberOfDays2', e.target.value);clearErrors('numberOfDays2')}}
                                                // onBlur={() => handleInputBlur('numberOfDays2')}
                                            
                                            />
                                               {errors.numberOfDays2 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.numberOfDays2.message)}</p>}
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
                                        <Controller
                                        name="pickupLocation2"
                                        control={control}
                                        rules={{ required: 'Select the Pickup Location' }}
                                        render={({ field }) => (
                                            <ReactGoogleAutocomplete
                                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                                language="en"
                                                className="form-input"
                                                // value={inputValues.pickupLocation2}
                                                // onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('pickupLocation2', e.target.value)}
                                                // country="country:in|country:ca"
                                                onPlaceSelected={(place) => {handleSelect2('pickupLocation2', place),field.onChange(place)}}
                                                onChange={()=>clearErrors('pickupLocation2')}
                                                
                                            />
                                        )}
                                        />
                                           {errors.pickupLocation2 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.pickupLocation2.message)}</p>}

                                            {/* <div className="error test2 text-danger">{errors.pickupLocation2}</div> */}
                                        </div>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Selected Package<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="package2"
                                                className="form-select text-white-dark"
                                                // value={inputValues.selectedPackage2}
                                                {...register('package2', { required: 'Select the Package' })}
                                                onChange={(e) => {handleselected2(e.target.value);clearErrors('package2')}}
                                                // onBlur={() => handleInputBlur('selectedPackage2')}
                                                
                                            >
                                                <option value="">--Select--</option>
                                                {packages2.map((Package2) => (
                                                    <option key={Package2.id} value={Package2.id}>
                                                        {Package2.package_name}
                                                    </option>
                                                ))}
                                            </select>
                                            {errors.package2 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.package2.message)}</p>}
                                        </div>
                                    </div>
                                </div>
                                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                                <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Drop Location<span>*</span>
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
                                                // value={inputValues.dropLocation}
                                                // onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('dropLocation', e.target.value)}
                                                // country="country:in|country:ca"
                                                onPlaceSelected={(place) => {handleSelect3('dropLocation', place);field.onChange(place)}}
                                                onChange={()=>clearErrors('dropLocation')}
                                                
                                            />
                                        )}
                                        />
                                           {errors.dropLocation && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.dropLocation.message)}</p>}
                                            {/* <div className="error test2 text-danger">{errors.dropLocation}</div> */}
                                        </div>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Assessment Code<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                        <Controller
                                        name="assessment_code2"
                                        control={control}
                                        rules={{ required: 'Select the Assessment Code' }}
                                        render={({ field }) => (
                                        <Select
                                            id="assessment_code2"
                                            className="Select input text-white-dark"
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
                                           {errors.assessment_code2 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.assessment_code2.message)}</p>}
                                            {/* <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                value={inputValues.assessment_code2}
                                                onChange={(e) => handleInputChange('assessment_code2', e.target.value)}
                                                // onBlur={() => handleInputBlur('assessment_code')}
                                                required
                                            >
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
                                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                                <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Pickup DateTime<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <input
                                                id="pickupDateTime2"
                                                type="datetime-local"
                                                // placeholder="Pickup DateTime"
                                                className="form-input"
                                                value={inputValues.pickupDateTime2}
                                                {...register('pickupDateTime2', { required: 'Choose the Pickup Date' })}
                                                onChange={(e) => {handleInputChange('pickupDateTime2', e.target.value);clearErrors('pickupDateTime2')}}
                                                min={currentDateTime}
                                                // onBlur={() => handleInputBlur('pickupDateTime2')}
                                                
                                            />
                                               {errors.pickupDateTime2 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.pickupDateTime2.message)}</p>}
                                            {/* <div className="error test2 text-danger">{errors.pickupDateTime2}</div> */}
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
                                        rules={{ required: 'Select the Assessment City' }}
                                        render={({ field }) => (
                                        <Select
                                            id="assessment_city2"
                                            className="Select input text-white-dark"
                                            value={options.find(option => option.value === inputValues.assessment_city2) }
                                            onChange={(selectedOption)=>{handleAssCityChange2(selectedOption,'assessment_city2');field.onChange(selectedOption),clearErrors('assessment_city2')}}
                                            options={options}
                                            isClearable
                                            placeholder="--Select--"
                                            classNamePrefix="select"
                                        
                                            styles={selectStyles}
                                            />
                                        )}
                                        />
                                           {errors.assessment_city2 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.assessment_city2.message)}</p>}
                                        {/* <select
                                                id="ctnSelect1"
                                                className="form-select text-white-dark"
                                                value={inputValues.assessment_city2}
                                                onChange={(e) => handleInputChange('assessment_city2', e.target.value)}
                                                // onBlur={() => handleInputBlur('assessment_city2')}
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
                                </div>
                                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                                <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Taxi Type<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id="taxiType2"
                                                className="form-select text-white-dark"
                                                value={inputValues.taxiType2}
                                                {...register('taxiType2', { required: 'Select the Taxi Type' })}
                                                onChange={(e) => {handleInputChange('taxiType2', e.target.value);clearErrors('taxiType2')}}
                                                // onBlur={() => handleInputBlur('taxiType2')}
                                                // onInput={(e) => handle}
                                            
                                            >
                                                <option value="">--Select--</option>
                                                {taxiType.length > 0 &&
                                                    taxiType.map((Taxi) => (
                                                        <option key={Taxi.id} value={Taxi.id}>
                                                            {Taxi.name}
                                                        </option>
                                                    ))}
                                            </select>
                                            {errors.taxiType2 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.taxiType2.message)}</p>}
                                        </div>
                                    </div>
                                    <div className="flex sm:flex-row flex-col center">
                                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                            Booking Reason/ Comment<span>*</span>
                                        </label>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <textarea
                                                id="bookingReason2"
                                                // type="text"
                                                placeholder="Reason/Comment For Booking"
                                                className="textarea"
                                                value={inputValues.bookingReason2}
                                                {...register('bookingReason2', { required: 'Enter the Booking Reason' })}
                                                onChange={(e) => {handleInputChange('bookingReason2', e.target.value);clearErrors('bookingReason2')}}
                                                // onBlur={() => handleInputBlur('bookingReason2')}
                                                
                                            />
                                               {errors.bookingReason2 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.bookingReason2.message)}</p>}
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
                                            {[...Array(numberOfEmployees2)].map((_, index) => (
                                                <div key={index} className="flex sm:flex-row flex-col center">
                                                    <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                                        Employee {index + 1}
                                                        <span>*</span>
                                                    </label>
                                                    {/* <div className='input-width'> */}
                                                    <div className="grid lg:grid-cols-2 w-full">
                                                        <div>
                                                        <select
                                                            id={`employee2${index + 1}`}
                                                            className="form-select text-white-dark"
                                                            value={(employeeDetails2[index] as Employee)?.people_name || ''}
                                                            {...register('people_name', { required: 'Select the Employee' })}
                                                            onChange={(e) => {handleEvent2(index, e.target.value);clearErrors('people_name')}}
                                                            
                                                        >
                                                            <option value="">--Select--</option>
                                                            {employee.map((emp) => (
                                            <option
                                                key={emp.people_cid}
                                                value={emp.people_name}
                                                className={selectedEmployees2.has(emp.people_name) && (employeeDetails2[index] as Employee)?.people_name !== emp.people_name ? 'option-faded' : 'option-dark'}
                                                disabled={selectedEmployees2.has(emp.people_name) && (employeeDetails2[index] as Employee)?.people_name !== emp.people_name}
                                            >
                                                {emp.people_name} | {emp.people_cid}
                                            </option>
                                        ))}
                                                        </select>
                                                        {/* {(employeeDetails2[index] as Employee)?.people_name === '' && errors.people_name && (
                                                            <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.people_name.message)}</p>
                                                            )} */}
                                                               {errors.people_name && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.people_name.message)}</p>}
                                                        </div>
                                                        <div className="sm:flex-row flex-col center w-full">
                                                            <input
                                                                id={`contact_number2${index + 1}`}
                                                                type="text"
                                                                placeholder="Contact Number"
                                                                className="form-input"
                                                                value={(employeeDetails2[index] as Employee)?.people_contact || ''}
                                                                {...register(`employees[${index}]people_contact`, { required: 'Enter the Contact No.', validate:validateContactNumber })}
                                                                onChange={(e) => { handleChange2(index, 'people_contact', e.target.value);
                                                                    setContactNumber(e.target.value) ;clearErrors(`employees[${index}]people_contact`)}}
                                                                onKeyPress={handleKeypress}
                                                                
                                                            />
                                                            
                                                                  {/* {(employeeDetails2[index] as Employee)?.people_contact === '' && errors.people_contact && (
                                                            <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.people_contact.message)}</p>
                                                            )} */}
                                                              {emperror && (
                                                                    <div style={{ color: 'red', fontSize: '10px' }}>{emperror}</div>
                                                                )}
                                                        </div>
                                                        {/* <div className="error test2 text-danger">{errors.employee}</div> */}
                                                    </div>
                                                </div>
                                                //  </div>
                                            ))}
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

export default AddTaxiBookings;
