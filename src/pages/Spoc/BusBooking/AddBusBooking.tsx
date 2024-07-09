import React, { ChangeEvent, Fragment, useEffect, useState } from 'react';
import IconCode from '../../../components/Icon/IconCode';
import { Tab } from '@headlessui/react';
import ReactGoogleAutocomplete from 'react-google-autocomplete';
import { API_BASE_URL } from '../../API';
import Swal from 'sweetalert2';
import { RefObject } from '@fullcalendar/core/preact';
import { useForm , SubmitHandler} from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import Select, { ActionMeta, SingleValue } from 'react-select';
import * as yup from 'yup';
interface InputState {
    pickupLocation: string;
    people_contact: string;
    pickupDateTime: string;
    taxiType: string;
    bookingReason: string;
    numberOfEmployees: string;
    pickupCity: string;
    dropLocation: string;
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
interface PlaceResult {
    formatted_address?: string;
}
interface AssessmentOption {
    value: string;
    label: string;
  }
interface codeOption{
    value:string;
    label:string;
}
interface EmployeeOption{
    value:string;
    label:string;
}
interface Employee {
    id_proof_type: string;
    id_proof_no: string;
  }
const AddBusBookings: React.FC = ()=> {
    const navigate = useNavigate();
    const [numberOfEmployees, setNumberOfEmployees] = useState(1);
    const access_token = localStorage.getItem('access_token');
    const admin_id = localStorage.getItem('admin_id');
    const subgroup_id = localStorage.getItem('subgroup_id');
    const group_id = localStorage.getItem('group_id');
    const user_type = localStorage.getItem('userRole');
    const [code, setCode] = useState<Assessment[]>([]);
    const [asseCity, setAsseCity] = useState<Assessment_city[]>([]);
    const [employee, setEmployee] = useState<Employee[]>([]);
    const has_auth_level = localStorage.getItem('has_auth_level') == '1';
    const has_auth_level2 = localStorage.getItem('has_auth_level') == '0';
    // console.log(group_id);

    const { register, handleSubmit, formState: { errors } } = useForm();
    const createHandleSelect = (field: 'pickupLocation' | 'dropLocation') => (place: PlaceResult, ref: RefObject<HTMLInputElement>) => {
        setInputValues((prevValues) => ({
            ...prevValues,
            [field]: place.formatted_address || '',
        }));
    };
    const [hasSingleEmployee, setHasSingleEmployee] = useState<number | null>(null);
//requiredfielderror
    const [cityError, setCityError] = useState('');
    const [selectedCity, setSelectedCity] = useState(null);



    useEffect(() => {
        const value = localStorage.getItem('has_single_employee');
        setHasSingleEmployee(value !== null ? Number(value) : null);
    }, []);

    // Function to handle change in the number of employees dropdown

   
    // console.log(numberOfEmployees);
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
    
    const [formErrors, setFormErrors] = useState<Partial<InputState>>({});
    const handleInputChange = (field: keyof InputState, value: string) => {
        setInputValues((prevValues) => ({
          ...prevValues,
          [field]: value,
        }));
      
        setFormErrors((prevErrors) => ({
          ...prevErrors,
          [field]: value ? '' : `Please enter a value for ${field}`,
        }));
      };
   
    // const handleInputChange = (field: keyof InputState, value: string) => {
    //     setInputValues((prevValues) => ({
    //         ...prevValues,
    //         [field]: value,
    //     }));
    // };

   
    useEffect(() => {
        fetchCode();
    }, []);

    // Function to fetch code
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
                const formatted: codeOption[]= data.response.AssCodes.map((Assessment:any)=> ({
                    key: Assessment.id,
                    value: `${Assessment.assessment_code}  ${Assessment.code_desc}`,
                    label: `${Assessment.assessment_code}  ${Assessment.code_desc}`,
                }));
                setcodeOptions(formatted) // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };
    const handleCodeChange = (selectedOption: SingleValue<codeOption>, actionMeta: ActionMeta<codeOption>) => {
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
                const formatted: AssessmentOption[]= data.response.Cities.map((Assessment_city:any)=> ({
                    key: Assessment_city.id,
                    value: Assessment_city.name,
                    label: Assessment_city.name,
                }));
                setOptions(formatted)
                // console.log(options);
                // setAsseCity(data2); // Set the fetched cities to state
            }
        } catch (error) {
            console.error('Error fetching :', error);
        }
    };
    
  const handleAssCityChange1 = (selectedOption:any) => {
    setSelectedCity(selectedOption);
    setCityError('');
  };

   
    const handleCityChange = (selectedOption: SingleValue<AssessmentOption>, actionMeta: ActionMeta<AssessmentOption>) => {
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
   
//Contact Validation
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
const validateContactNumber = (contact:string) => {
    if (contact.length !== 10) {
      setempError('Contact number should be exactly 10 digits');
      return false;
    } else if (!/^\d{10}$/.test(contact)) {
      setempError('Contact number should only contain digits');
      return false;
    } else {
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
  const [errorMessage, setErrorMessage] = useState('');
    
    //FOrmsubmit 
    const onSubmit =  async () => {
        if (Object.values(formErrors).some(error => error)) {
            return;
          }
        const isContactValid = validateContactNumber(contactNumber);
        const isIdProofValid = handleValidSubmit();
        if (!selectedCity) {
            setCityError('This field is required');
          }
        if (!isContactValid || !isIdProofValid) {
          setErrorMessage('Please fix the errors before submitting the form.');
          return;
        }
        try {
            if (hasSingleEmployee === 0) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const formData = new URLSearchParams();
                    formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('access_token', access_token);
                    formData.append('admin_id', admin_id);
                    formData.append('user_type', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('pickup_city', inputValues.pickupLocation);
                    formData.append('drop_city', inputValues.dropLocation);
                    formData.append('boarding_point', inputValues.boarding);
                    formData.append('bus_type_priority_1', inputValues.busPriority_1);
                    formData.append('bus_type_priority_2', inputValues.busPriority_2);
                    formData.append('bus_type_priority_3', inputValues.busPriority_3);
                    formData.append('preferred_bus', inputValues.Preferred);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('no_of_seats', numberOfEmployees.toString());
                    const pickupTimeFrom = new Date(inputValues.pickup_time_from);
                    const pickupTimeTo = new Date(inputValues.pickup_time_to);

                    const formattedPickupTimeFrom = pickupTimeFrom.toISOString().slice(0, 16).replace('T', ' ');
                    const formattedPickupTimeTo = pickupTimeTo.toISOString().slice(0, 16).replace('T', ' ');

                    const time_range = `${formattedPickupTimeTo}::${formattedPickupTimeFrom}`;
                    formData.append('time_range', time_range);

                    employeeDetails.forEach((emp, index) => {
                        if (emp) {
                            formData.append(`employee_id_${index + 1}`, (emp as Employee).id); // Assuming people_cid is the id
                            formData.append(`employee_name_${index + 1}`, (emp as Employee).people_name);
                            formData.append(`employee_contact_${index + 1}`, (emp as Employee).people_contact);
                            formData.append(`age_${index + 1}`, (emp as Employee).age);
                            formData.append(`gender_${index + 1}`, (emp as Employee).gender);
                            formData.append(`id_proof_type_${index + 1}`, (emp as Employee).id_proof_type);
                            formData.append(`id_proof_no_${index + 1}`, (emp as Employee).id_proof_no);
                        }
                    });
                    console.log('Form Data:', formData.toString());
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
                    const response = await fetch(`${API_BASE_URL}/bus/addBusBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });
                    
                  
                    const data = await response.json();
                    
                    // const message = data.response.Message;
                    if (response.ok && data.success === "1") {
                           
                        const message = data.response.Message;
                        // console.log(message);
            
                       
                        navigate('/Spoc/Bus', { state: { message } });
                    } 
                    else {
                        const message2 = data.error;
                         navigate('/Spoc/Bus', { state: { message2 } });
                    }
                }
                    //   console.log(data);
                }
            }
            if (hasSingleEmployee === 1) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('admin_id', admin_id);
                    formData.append('user_type', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('pickup_city', inputValues.pickupLocation);
                    formData.append('drop_city', inputValues.dropLocation);
                    formData.append('boarding_point', inputValues.boarding);
                    formData.append('bus_type_priority_1', inputValues.busPriority_1);
                    formData.append('bus_type_priority_2', inputValues.busPriority_2);
                    formData.append('bus_type_priority_3', inputValues.busPriority_3);
                    formData.append('preferred_bus', inputValues.Preferred);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('employee_id_1', '');
                    formData.append('employee_name_1', '');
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
                        customClass:'sweet-alerts',
                    });

                    console.log('Form Data:', formData.toString());
                    if (confirmation.isConfirmed) {
                    const response = await fetch(`${API_BASE_URL}/bus/addBusBooking`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/x-www-form-urlencoded',
                        },
                        body: formData.toString(),
                    });
                    
                  
                   
                    const data = await response.json();
                    if (response.ok && data.success === "1") {
                           
                        const message = data.response.Message;
            
                       
                        navigate('/Spoc/Bus', { state: { message } });
                    } 
                    else {
                        const message2 = data.error;
                         navigate('/Spoc/Bus', { state: { message2 } });
                    }
                }
                    //   console.log(data);
                }
                
            }
        } catch (error) {
            console.error('Error adding booking:', error);
        }
    };
    
   
    const [selectedOption, setSelectedOption] = useState(null);
    const handleSelectChange = (selectedEmployee:any,employeeIndex:any) => {
        setSelectedOption(selectedOption);
        
        handleEvent(employeeIndex, selectedEmployee.value);
      };
     const [employeeDetails, setEmployeeDetails] = useState<Array<Employee | {}>>([]);
   const handleNumberOfEmployeesChange = (value :any) => {
        const num = parseInt(value, 10);
        setNumberOfEmployees(num);
        setEmployeeDetails((prevDetails) => {
            const updatedDetails = new Array(num).fill({}).map((_, index) => prevDetails[index] || {});
            return updatedDetails;
        });
    };

    const handleEvent = (employeeIndex:number, people_name:string) => {
        const selectedEmployee = employee.find((emp) => emp.people_name === people_name) || {};
        setEmployeeDetails((prevDetails) => {
            const updatedDetails = [...prevDetails];
            updatedDetails[employeeIndex] = { ...updatedDetails[employeeIndex], ...selectedEmployee };
            return updatedDetails;
        });
    };

    const handleChange = (index:number, field : string, value : string) => {
        setEmployeeDetails((prevDetails) => {
            const updatedDetails = [...prevDetails];
            updatedDetails[index] = {
                ...updatedDetails[index],
                [field]: value,
            };
            return updatedDetails;
        });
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



    return (
        <div className="panel" id="justify_pills">
            <div className="text-center">
                <h5 className="text-xs font-semibold dark:text-white-light text-center">ADD BUS BOOKINGS</h5>
            </div>
           <form className="space-y-0.5 p-5 center " onSubmit={handleSubmit(onSubmit)}>
                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                   <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Pickup City<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <ReactGoogleAutocomplete
                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                language="en"
                                className="form-input"
                                id="pickup"
                                value={inputValues.pickupLocation}
                                // {...register('pickup', { required: '  required' })}
                                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('pickupLocation', e.target.value)}
                                country="country:in|country:ca" // Limit to India and Canada (optional)
                                onPlaceSelected={createHandleSelect('pickupLocation')}
                                isSearchable={true}
                                required
                            />

                            {errors.pickupLocation && <p>{String(errors.pickupLocation.message)}</p>}
                        </div>
                        </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Bus Type Priority 1<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="busPriority_1" 
                                className="form-select text-white-dark"
                                value={inputValues.busPriority_1}
                                // {...register('busPriority_1', { required: ' Select Bus Priority' })}
                                onChange={(e) => handleInputChange('busPriority_1', e.target.value)}
                                // onBlur={() => handleInputBlur('busPriority_1')}
                                required
                                
                            >
                                <option value=''>--Select--</option>
                                <option value='AC Seater'>AC Seater</option>
                                <option value='AC Sleeper'>AC Sleeper</option>
                                <option value='NON AC Seater'>NON AC Seater</option>
                                <option value='NON AC Sleeper'>NON AC Sleeper</option>
                                
                            </select>
                            
                        </div>
                    </div>
                </div>
                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Drop City/Location<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <ReactGoogleAutocomplete
                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                language="en"
                                className="form-input"
                                id= "drop"
                                value={inputValues.dropLocation}
                                // {...register('drop', { required: '  required' })}
                                onChange={(e: ChangeEvent<HTMLInputElement>) => handleInputChange('dropLocation', e.target.value)}
                                country="country:in|country:ca" // Limit to India and Canada (optional)
                                onPlaceSelected={createHandleSelect('dropLocation')}
                                required
                            />

                            {/* {errors.dropLocation && <p>{String(errors.dropLocation.message)}</p>} */}
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Bus Type Priority 2<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="busPriority_2"
                                className="form-select text-white-dark"
                                value={inputValues.busPriority_2}
                                // {...register('busPriority_2', { required: 'Select Bus Priority' })}
                                onChange={(e) => handleInputChange('busPriority_2', e.target.value)}
                                // onBlur={() => handleInputBlur('busPriority_2')}
                                required
                            >
                                <option value=''>--Select--</option>
                                <option value='AC Seater'>AC Seater</option>
                                <option value='AC Sleeper'>AC Sleeper</option>
                                <option value='NON AC Seater'>NON AC Seater</option>
                                <option value='NON AC Sleeper'>NON AC Sleeper</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="grid lg:grid-cols-2 gap-5 p-2 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Pickup Time From<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="pickuptimefrom"
                                type="datetime-local"
                                placeholder="Preferred Bus (If Any)"
                                className="form-input"
                                value={inputValues.pickup_time_from}
                                // {...register('pickuptimefrom', { required: '  required' })}
                                onChange={(e) => handleInputChange('pickup_time_from', e.target.value)}
                                min={currentDateTime}
                                // onBlur={() => handleInputBlur('pickup_time_from')}
                                required
                            />
                           {/* {errors.pickup_time_from && <p>{String(errors.pickup_time_from.message)}</p>} */}
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Bus Type Priority 3<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="ctnSelect3"
                                className="form-select text-white-dark"
                                value={inputValues.busPriority_3}
                                // {...register('ctnSelect3', { required: ' Select Bus Priority' })}
                                onChange={(e) => handleInputChange('busPriority_3', e.target.value)}
                                // onBlur={() => handleInputBlur('busPriority_3')}
                                required
                            
                            >
                                <option value=''>--Select--</option>
                                <option value='AC Seater'>AC Seater</option>
                                <option value='AC Sleeper'>AC Sleeper</option>
                                <option value='NON AC Seater'>NON AC Seater</option>
                                <option value='NON AC Sleeper'>NON AC Sleeper</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="grid lg:grid-cols-2 gap-5 p-2 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Pickup Time To<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="pickup_date_to"
                                type="datetime-local"
                                placeholder="Pickup Time To"
                                className="form-input"
                                value={inputValues.pickup_time_to}
                                // {...register('pickup_date_to', { required: '  required' })}
                                onChange={(e) => handleInputChange('pickup_time_to', e.target.value)}
                                min={currentDateTime}
                                
                                // onBlur={() => handleInputBlur('pickup_time_to')}
                                required
                            />
                             {/* {errors.pickup_time_to && <p>{String(errors.pickup_time_to.message)}</p>} */}
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Preferred Bus (If Any)<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="Preferred"
                                    type="text"
                                    placeholder="Preferred Bus"
                                    className="form-input"
                                    value={inputValues.Preferred}
                                    // {...register('Preferred', { required: '  required' })}
                                    onChange={(e) => handleInputChange('Preferred', e.target.value)}
                                    // onBlur={() => handleInputBlur('Preferred')}
                                    required
                                />
                                {/* {errors.Preferred && <p>{String(errors.Preferred.message)}</p>} */}
                            </div>
                        </div>
                    </div>
                    <div className="grid lg:grid-cols-2 gap-5 p-2 Add_form">
                        <div className="flex sm:flex-row flex-col center">
                            <label htmlFor="Assessment1" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                Assessment City<span>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full ">
                            <Select
                            id="assessment_code"
                            className="Select input text-white-dark"
                         
                            value={options.find(option => option.value === inputValues.assessment_city) }
                            onChange={(e)=>{handleCityChange;handleAssCityChange1}}
                            options={options}
                            isClearable
                            placeholder="--Select--"
                            classNamePrefix="select"
                            
                            
                            />
                             {cityError && <div style={{color:'red'}}>{cityError}</div>}
                            {/* <select
                            // type='text'
                                id="assessment_city"
                                className={`form-select text-white-dark ${errors.assessment_city ? 'border-red-500' : ''}`}
                                value={inputValues.assessment_city}
                                // {...register('assessment_city', { required: true })}
                                onChange={(e) => handleInputChange('assessment_city', e.target.value)}
                                // onBlur={() => handleInputBlur('assessment_city')}
                                required
                             
                                
                            >
                                
                                <option value=''>--Select--</option>
                                {asseCity.length > 0 &&
                                    asseCity.map((Assessment_city) => (
                                        <option key={Assessment_city.id} value={Assessment_city.name}>
                                            {Assessment_city.name}
                                        </option>
                                    ))}
                                   
                            </select>     */}
                            {/* {errors.assessment_city && <p>{String(errors.assessment_city.message)}</p>} */}
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Boarding Point<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="boarding"
                                type="text"
                                placeholder="Boarding Point"
                                className="form-input"
                                value={inputValues.boarding}
                                // {...register('boarding', { required: '  required' })}
                                onChange={(e) => handleInputChange('boarding', e.target.value)}
                                // onBlur={() => handleInputBlur('boarding')}
                                required
                            />
                             {/* {errors.boarding && <p>{String(errors.boarding.message)}</p>} */}
                        </div>
                    </div>
                </div>
                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Assessment Code<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                        <Select
                            id="assessment_code"
                            className="Select input text-white-dark"
                         
                            value={options.find(option => option.value === inputValues.assessment_code) }
                            onChange={handleCodeChange}
                            options={codeoptions}
                            isClearable
                            placeholder="--Select--"
                            classNamePrefix="select"
                            required
                            // styles={customStyles}
                            />
                            {/* <select
                                id="assessment_code"
                                className="form-select text-white-dark"
                                value={inputValues.assessment_code}
                                // {...register('assessment_code', { required: '  required' })}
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
                                // {...register('bookingReason', { required: ' is required' })}
                                onChange={(e) => handleInputChange('bookingReason', e.target.value)}
                                // onBlur={() => handleInputBlur('bookingReason')}
                                required
                            />
                             {/* {errors.bookingReason && <p>{String(errors.bookingReason.message)}</p>} */}
                        </div>
                    </div>
                </div>
                {hasSingleEmployee === 0 && (
                    <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                        <div className="flex sm:flex-row flex-col center ">
                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                Number Of Employee<span>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <select
                                    id="ctnSelect1"
                                    className="form-select text-white-dark"
                                    // value={inputValues.numberOfEmployees}
                                    // onBlur={() => handleInputBlur('suggestedPackage')}
                                    onChange={(e) => handleNumberOfEmployeesChange(e.target.value)}
                                    required
                                >
                                    
                                    <option value="1">1</option>
                                    <option value="2">2</option>
                                    <option value="3">3</option>
                                    <option value="4">4</option>
                                    <option value="5">5</option>
                                    <option value="6">6</option>
                                </select>
                            </div>
                        </div>
                    </div>
                )}
                <hr></hr><br></br>
              
                <div>
                
                {hasSingleEmployee === 0 && numberOfEmployees > 0 && (
                    <>
                        <div>
                            <h5 className="text-sm font-semibold dark:text-white-light ml-2 text-center">EMPLOYEE DETAILS</h5>
                        </div>
                        <br />
                        <div className="grid lg:grid-cols-1 p-2 Add_form space-y-2 " >
                            {[...Array(numberOfEmployees)].map((_, index) => (
                                <div key={index} className="flex sm:flex-row flex-col center">
                                    <label htmlFor={`horizontalEmail${index + 1}`} className="mb-0 label_width_employee sm:ltr:mr-2 rtl:ml-2">
                                        Employee {index + 1}
                                        <span>*</span>
                                    </label>
                                    <div className="grid lg:grid-cols-6 w-full">
                                    {/* <Select 
                                        id={`employee${index + 1}`}
                                        className="Select text-white-dark"
                                        value={selectedOption}
                                        onChange={handleSelectChange}
                                        options={Empoptions}
                                        required
                                    /> */}
                                        <select
                                            id={`employee${index + 1}`}
                                            className="form-select text-white-dark"
                                            value={(employeeDetails[index] as Employee)?.people_name || ''}
                                            onChange={(e) => handleEvent(index, e.target.value)}
                                            required
                                        >
                                            <option value="">--Select--</option>
                                            {employee.map((emp) => (
                                                <option key={emp.people_cid} value={emp.people_name}>
                                                    {emp.people_name} | {emp.people_cid}
                                                </option>
                                            ))}
                                        </select>
                                        
                                        <div className="sm:flex-row flex-col center w-full">
                                            <input
                                                id={`contact_number${index + 1}`}
                                                type="text"
                                                placeholder="Contact Number"
                                                className="form-input"
                                                value={(employeeDetails[index] as Employee)?.people_contact || ''}
                                                // onChange={(e) => handleChange(index, 'people_contact', e.target.value)}
                                                onChange={(e) => { handleChange(index, 'people_contact', e.target.value);
                                                    setContactNumber(e.target.value) }}
                                                onKeyPress={handleKeypress}
                                                required
                                            />
                                             {emperror && (
                                            <div style={{ color: 'red', fontSize: '10px' }}>{emperror}</div>
                                        )}
                                        </div>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <input
                                                id={`Age${index + 1}`}
                                                type="text"
                                                placeholder="Age Of Passenger"
                                                className="form-input"
                                                value={(employeeDetails[index] as Employee)?.age || ''}
                                                onChange={(e) => handleChange(index, 'age', e.target.value)}
                                                onKeyDown={(e) => {
                                                    if (e.key.match(/[0-9]/) && (e.target as HTMLInputElement).value.length >= 2) {
                                                      e.preventDefault();
                                                    }
                                                  }}
                                            />
                                        </div>
                                        <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id={`gender${index + 1}`}
                                                className="form-select text-white-dark"
                                                value={(employeeDetails[index] as Employee)?.gender || ''}
                                                onChange={(e) => handleChange(index, 'gender', e.target.value)}
                                                required
                                            >
                                                <option value="">Gender</option>
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>
                                        <div className="sm:flex-row flex-col center w-full">
                                        <select
                                        id={`idProofType${index + 1}`}
                                        className="form-select text-white-dark"
                                        value={(employeeDetails[index] as Employee)?.id_proof_type || ''}
                                        onChange={(e) => handleChange(index, 'id_proof_type', e.target.value)}
                                        >
                                        <option value="ID Proof Type">ID Proof Type</option>
                                        <option value="Adhar Card">Adhar Card</option>
                                        <option value="Pan Card">Pan Card</option>
                                        <option value="Voter ID">Voter ID</option>
                                        <option value="Driving License">Driving License</option>
                                      
                                        </select>
                                        </div>
                                        <div className="flex sm:flex-row flex-col center w-full">
                                            <div className='grid sm:grid-rows-2'>
                                        <input
                                            id={`idCardNumber${index + 1}`}
                                            type="text"
                                            placeholder="ID Card Number"
                                            className="form-textarea"
                                            value={(employeeDetails[index] as Employee)?.id_proof_no|| ''}
                                            onChange={(e) => handleChange(index, 'id_proof_no', e.target.value)}
                                            onKeyDown={(e) => {
                                                // Prevent entering extra digits after maxLength
                                                if (e.key.match(/[0-9]/) && (e.target as HTMLInputElement).value.length >= maxLength) {
                                                  e.preventDefault();
                                                }
                                              }}
                                        />
<div>
                                        {idCardNumberError && (
                                            <div style={{ color: 'red', fontSize: '10px' }}>{idCardNumberError}</div>
                                        )}
                                        </div>
                                        </div>
                                        </div>
                                    
    
                                        {/* <div className="sm:flex-row flex-col center w-full">
                                            <select
                                                id={`idProofType${index + 1}`}
                                            //    / placeholder="ID Proof Type"
                                                className="form-select text-white-dark"
                                                value={(employeeDetails[index] as Employee)?.id_proof_type || ''}
                                                onChange={(e) => handleChange(index, 'id_proof_type', e.target.value)}
                                            >
                                                 <option value="ID Proof Type">ID Proof Type</option>
                                                <option value="Adhar Card">Adhar Card</option>
                                                <option value="Pan Card">Pan Card</option>
                                                <option value="Voter ID">Voter ID</option>
                                                <option value="Driving License">Driving License</option>
                                            </select>
                                        </div>
                                        <div className="flex sm:flex-row flex-col center w-full">
                                            <input
                                                id={`idCardNumber${index + 1}`}
                                                type="text"
                                                placeholder="ID Card Number"
                                                className="form-textarea"
                                                value={(employeeDetails[index] as Employee)?.id_proof_no || ''}
                                                onChange={(e) => {handleChange(index, 'id_proof_no', e.target.value)}}
                                            />
                                            
                                            {idCardNumberError && (
                                                <div style={{color: 'red', fontSize: '9px'}}>{idCardNumberError}</div>
                                            )}
                                        </div> */}
                                        
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="grid lg:grid-cols-3 p-2 gap-5"></div>
                    </>
                )}
                </div>

                {has_auth_level && (
                                    <div className="flex justify-center">
                                        <div>
                                            <button type="submit" className="btn btn-primary mr-2" >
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

export default AddBusBookings;