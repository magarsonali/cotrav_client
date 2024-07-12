import React, { ChangeEvent, Fragment, useEffect, useState } from 'react';
import IconCode from '../../../components/Icon/IconCode';
import { Tab } from '@headlessui/react';
import ReactGoogleAutocomplete from 'react-google-autocomplete';
import { API_BASE_URL } from '../../API';
import Swal from 'sweetalert2';
import { RefObject } from '@fullcalendar/core/preact';
import { useForm , SubmitHandler, Controller, FieldErrors} from 'react-hook-form';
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
    people_name:string;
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
    const Bus = localStorage.getItem('is_bus') == '0';
    // console.log(group_id);

    const { register,handleSubmit, formState: { errors },control,clearErrors } = useForm();
    const createHandleSelect = (field: 'pickupLocation' | 'dropLocation', place: google.maps.places.PlaceResult)=> {
        setInputValues((prevValues) => ({
            ...prevValues,
            [field]: place.formatted_address || '',
        }));
    };
    const [hasSingleEmployee, setHasSingleEmployee] = useState<number | null>(null);
;



    useEffect(() => {
        const value = localStorage.getItem('has_single_employee');
        setHasSingleEmployee(value !== null ? Number(value) : null);
    }, []);

    // Function to handle change in the number of employees dropdown

   
   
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
    
    // const [formErrors, setFormErrors] = useState<Partial<InputState>>({});
    // const handleInputChange = (field: keyof InputState, value: string) => {
    //     setInputValues((prevValues) => ({
    //       ...prevValues,
    //       [field]: value,
    //     }));
      
    //     setFormErrors((prevErrors) => ({
    //       ...prevErrors,
    //       [field]: value ? '' : `Please enter a value for ${field}`,
    //     }));
    //   };
   
    const handleInputChange = (field: keyof InputState, value: string) => {
        setInputValues((prevValues) => ({
            ...prevValues,
            [field]: value,
        }));
    };

   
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
    const handleCodeChange = (selectedOption: SingleValue<codeOption>, fieldName:string) => {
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
    
//   const handleAssCityChange1 = (selectedOption:any) => {
//     setSelectedCity(selectedOption);
//     setCityError('');
//   };

   
    const handleCityChange = (selectedOption: SingleValue<AssessmentOption>, fieldName:string) => {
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
const validateContactNumber = (value: any) => {
    for (let i = 0; i < employeeDetails.length; i++) {
      const employee = employeeDetails[i];
      if ('people_contact' in employee) {
        const contactNumber = employee.people_contact;
        if (contactNumber.length !== 10) {
          setempError('Contact number should be exactly 10 digits');
          return false;
        } else {
          setempError('');
          return true;
        }
      }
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
  const [errorvalidMessage, setvalidErrorMessage] = useState('');
    
    //FOrmsubmit 
    const OnSubmit =  async () => {
       
        // // const isContactValid = validateContactNumber(contactNumber);
        const isIdProofValid = handleValidSubmit();
       
        if (!isIdProofValid) {
          setvalidErrorMessage('Please fix the errors before submitting the form.');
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
  const getErrorMessage = (index: number, field: keyof Employee) => {
    const fieldError = (errors.employeeDetails as FieldErrors<Employee>[] | undefined)?.[index]?.[field];
    return fieldError ? (fieldError.message as string) : null;
};
    return (
        <div className="panel" id="justify_pills">
            <div className="text-center">
                <h5 className="text-xs font-semibold dark:text-white-light text-center">ADD BUS BOOKINGS</h5>
            </div>
           <form className="space-y-0.5 p-5 center " onSubmit={handleSubmit(OnSubmit)}>
                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                   <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Pickup City<span>*</span>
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
                                value={inputValues.pickupLocation}
                                // {...register('pickupLocation', { required: 'Enter the Pickup Location' })}
                                onChange={(e: ChangeEvent<HTMLInputElement>) => {handleInputChange('pickupLocation', e.target.value);clearErrors('select');clearErrors('pickupLocation')}}
                                country="country:in|country:ca" // Limit to India and Canada (optional)
                                onPlaceSelected={(place) =>{field.onChange(place);createHandleSelect('pickupLocation',place)}}
                                // onChange={(e: ChangeEvent<HTMLInputElement>) => {handleInputChange('pickupLocation', e.target.value);clearErrors('pickupLocation')}}
                                isSearchable={true}
                                // onChange={()=>{ clearErrors('pickupLocation');}}
                                
                            />
                        )}
                        />
                            {errors.pickupLocation && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.pickupLocation.message)}</p>}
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
                                {...register('busPriority_1', { required: ' Select Bus Priority' })}
                                onChange={(e) =>{handleInputChange('busPriority_1', e.target.value);clearErrors('busPriority_1')}}
                                // onBlur={() => handleInputBlur('busPriority_1')}
                                
                                
                            >
                                <option value=''>--Select--</option>
                                <option value='AC Seater'>AC Seater</option>
                                <option value='AC Sleeper'>AC Sleeper</option>
                                <option value='NON AC Seater'>NON AC Seater</option>
                                <option value='NON AC Sleeper'>NON AC Sleeper</option>
                                
                            </select>
                            {errors.busPriority_1 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.busPriority_1.message)}</p>}
                        </div>
                    </div>
                </div>
                <div className="grid lg:grid-cols-2 gap-5 p-2 mt-2 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Drop City/Location<span>*</span>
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
                                id= "dropLocation"
                                value={inputValues.dropLocation}
                                // {...register('dropLocation', { required: 'Enter the Drop Location' })}
                                onChange={(e: ChangeEvent<HTMLInputElement>) => {handleInputChange('dropLocation', e.target.value);clearErrors('dropLocation')}}
                                country="country:in|country:ca" // Limit to India and Canada (optional)
                                onPlaceSelected={(place) =>{field.onChange(place);createHandleSelect('dropLocation',place)}}
                                
                            />
                            )}
                            />

                            {errors.dropLocation && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.dropLocation.message)}</p>}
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
                                {...register('busPriority_2', { required: 'Select Bus Priority' })}
                                onChange={(e) => {handleInputChange('busPriority_2', e.target.value);clearErrors('busPriority_2')}}
                                // onBlur={() => handleInputBlur('busPriority_2')}
                                
                            >
                                <option value=''>--Select--</option>
                                <option value='AC Seater'>AC Seater</option>
                                <option value='AC Sleeper'>AC Sleeper</option>
                                <option value='NON AC Seater'>NON AC Seater</option>
                                <option value='NON AC Sleeper'>NON AC Sleeper</option>
                            </select>
                            {errors.busPriority_2 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.busPriority_2.message)}</p>}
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
                                id="pickup_time_from"
                                type="datetime-local"
                                placeholder="Preferred Bus (If Any)"
                                className="form-input"
                                value={inputValues.pickup_time_from}
                                {...register('pickup_time_from', { required: 'Choose the Pickup Date' })}
                                onChange={(e) =>{ handleInputChange('pickup_time_from', e.target.value); clearErrors('pickup_time_from')}}
                                min={currentDateTime}
                                // onBlur={() => handleInputBlur('pickup_time_from')}
                                
                            />
                           {errors.pickup_time_from && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.pickup_time_from.message)}</p>}
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Bus Type Priority 3<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="busPriority_3"
                                className="form-select text-white-dark"
                                value={inputValues.busPriority_3}
                                {...register('busPriority_3', { required: ' Select Bus Priority' })}
                                onChange={(e) =>{handleInputChange('busPriority_3', e.target.value);clearErrors('busPriority_3')}}
                                // onBlur={() => handleInputBlur('busPriority_3')}
                                
                            
                            >
                                <option value=''>--Select--</option>
                                <option value='AC Seater'>AC Seater</option>
                                <option value='AC Sleeper'>AC Sleeper</option>
                                <option value='NON AC Seater'>NON AC Seater</option>
                                <option value='NON AC Sleeper'>NON AC Sleeper</option>
                            </select>
                            {errors.busPriority_3 && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.busPriority_3.message)}</p>}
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
                                id="pickup_time_to"
                                type="datetime-local"
                                placeholder="Pickup Time To"
                                className="form-input"
                                value={inputValues.pickup_time_to}
                                {...register('pickup_time_to', { required: 'Choose the Pickup Date' })}
                                onChange={(e) => {handleInputChange('pickup_time_to', e.target.value);clearErrors('pickup_time_to')}}
                                min={currentDateTime}
                                
                                // onBlur={() => handleInputBlur('pickup_time_to')}
                                
                            />
                             {errors.pickup_time_to && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.pickup_time_to.message)}</p>}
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
                                    {...register('Preferred', { required: 'Enter the preferred Bus' })}
                                    onChange={(e) => {handleInputChange('Preferred', e.target.value);clearErrors('Preferred')}}
                                    // onBlur={() => handleInputBlur('Preferred')}
                                    
                                />
                                {errors.Preferred && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.Preferred.message)}</p>}
                            </div>
                        </div>
                    </div>
                    <div className="grid lg:grid-cols-2 gap-5 p-2 Add_form">
                        <div className="flex sm:flex-row flex-col center">
                            <label htmlFor="Assessment1" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                Assessment City<span>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full ">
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
                            {errors.assessment_city && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.assessment_city.message)}</p>}
                            {/* {formErrors.assessment_city && (
                                <div className="error-message">{formErrors.assessment_city}</div>
                             )} */}
                             {/* {cityError && <div style={{color:'red'}}>{cityError}</div>} */}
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
                                {...register('boarding', { required: 'Enter the Boarding Point' })}
                                onChange={(e) => {handleInputChange('boarding', e.target.value);clearErrors('boarding')}}
                                // onBlur={() => handleInputBlur('boarding')}
                              
                            />
                             {errors.boarding && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.boarding.message)}</p>}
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
                            {errors.assessment_code && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.assessment_code.message)}</p>}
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
                                {...register('bookingReason', { required: 'Enter the Booking Reason' })}
                                onChange={(e) => {handleInputChange('bookingReason', e.target.value);clearErrors('bookingReason')}}
                                // onBlur={() => handleInputBlur('bookingReason')}
                                
                            />
                             {errors.bookingReason && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.bookingReason.message)}</p>}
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
                                        className="form-select text-white-dark"
                                        value={(employeeDetails[index] as Employee)?.people_name || ''}
                                        onChange={(e) => handleEvent(index, e.target.value)}
                                        required
                                    /> */}
                                    <div>
                                    <Controller
                                    name={`employeeDetails[${index}].people_name`}
                                    control={control}
                                    // defaultValue={(employeeDetails[index] || {}).people_name || ''}
                                    rules={{ required: 'Select the Employee' }}
                                    render={({ field }) => (
                                        <select
                                            id={`employee${index + 1}`}
                                            className="form-select text-white-dark"
                                            value={(employeeDetails[index] as Employee)?.people_name || ''}
                                            // {...register(`employeeDetails[${index}].people_name`, { required: ' Select the Employee' })}
                                            onChange={(e) => {field.onChange(e);handleEvent(index, e.target.value);clearErrors(`employeeDetails[${index}].people_name`)}}
                                            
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
                                    )}
                                    />
                                    {getErrorMessage(index, 'people_name') && (
                                <p style={{ color: 'red', fontSize: '10px' }}>{getErrorMessage(index, 'people_name')}</p>
                            )}
                                        {/* {(employeeDetails[index] as Employee)?.people_name === '' && errors.people_name && (
                                    <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.people_name.message)}</p>
                                    )}
                                        {errors.people_name && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.people_name.message)}</p>} */}
                                        </div>
                                        <div className="sm:flex-row flex-col center w-full">
                                        <Controller
                                        name={`employeeDetails.${index}.people_contact`}
                                        control={control}
                                        rules={{
                                            required: 'enetr the conatct no'
                                          }}
                                        render={({ field }) => (
                                            <input
                                                id={`contact_number${index + 1}`}
                                                type="text"
                                                placeholder="Contact Number"
                                                className="form-input"
                                                // {...register(`employeeDetails[${index}].people_contact`, { required: 'Enter the Contact No.', validate:validateContactNumber })}
                                                value={(employeeDetails[index] as Employee)?.people_contact || ''}
                                                // onChange={(e) => handleChange(index, 'people_contact', e.target.value)}
                                                onChange={(e) => { handleChange(index, 'people_contact', e.target.value);field.onChange(e);
                                                    clearErrors(`employeeDetails[${index}].people_contact`),validateContactNumber(contactNumber)}}
                                                onKeyPress={handleKeypress}
                                                
                                            />
                                                )}
                                                />
                                                 {getErrorMessage(index, 'people_contact') && (
                                <p style={{ color: 'red', fontSize: '10px' }}>{getErrorMessage(index, 'people_contact')}</p>
                            )}
                                             {emperror && (
                                            <div style={{ color: 'red', fontSize: '10px' }}>{emperror}</div>
                                        )}
                                        {/* {errors.people_contact && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.people_contact.message)}</p>} */}
                                        </div>
                                        <div className="sm:flex-row flex-col center w-full">
                                        <Controller
                                        name={`employeeDetails.${index}.age`}
                                        control={control}
                                        //  rules={{ required: 'Enter the Age' }}
                                        render={({ field }) => (
                                            <input
                                                id={`Age${index + 1}`}
                                                type="text"
                                                placeholder="Age Of Passenger"
                                                className="form-input"
                                                value={(employeeDetails[index] as Employee)?.age || ''}
                                                // {...register(`employeeDetails[${index}].age`, { required: 'Enter the Age' })}
                                                onChange={(e) => {field.onChange(e);handleChange(index, 'age', e.target.value);clearErrors(`employeeDetails[${index}].age`)}}
                                                onKeyDown={(e) => {
                                                    if (e.key.match(/[0-9]/) && (e.target as HTMLInputElement).value.length >= 2) {
                                                      e.preventDefault();
                                                    }
                                                  }}
                                            />
                                                )}
                                                />
                                            {getErrorMessage(index, 'age') && (
                                <p style={{ color: 'red', fontSize: '10px' }}>{getErrorMessage(index, 'age')}</p>
                            )}
                             {(employeeDetails[index] as Employee)?.age === '' && errors.age && (
                                    <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.age.message)}</p>
                                    )}
                                             {/* {errors.age && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.age.message)}</p>} */}
                                        </div>
                                        <div className="sm:flex-row flex-col center w-full">
                                        <Controller
                                        name={`employeeDetails.${index}.gender`}
                                        control={control}
                                        // rules={{ required: 'Select the Gender' }}
                                        render={({ field }) => (
                                            <select
                                                id={`gender${index + 1}`}
                                                className="form-select text-white-dark"
                                                value={(employeeDetails[index] as Employee)?.gender || ''}
                                                // {...register(`employeeDetails[${index}].gender`, { required: 'Select the Gender' })}
                                                onChange={(e) => {field.onChange(e);handleChange(index, 'gender', e.target.value),clearErrors(`employeeDetails[${index}].gender`)}}
                                                
                                            >
                                                <option value="">Gender</option>
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        )}
                                        />
                                         {getErrorMessage(index, 'gender') && (
                                <p style={{ color: 'red', fontSize: '10px' }}>{getErrorMessage(index, 'gender')}</p>
                            )}
                                            {/* {errors.gender && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.gender.message)}</p>} */}
                                        </div>
                                        <div className="sm:flex-row flex-col center w-full">
                                        <Controller
                                        name={`employeeDetails.${index}.id_proof_type`}
                                        control={control}
                                        // rules={{ required: 'Select the Id Proof' }}
                                        render={({ field }) => (
                                        <select
                                        id={`idProofType${index + 1}`}
                                        className="form-select text-white-dark"
                                        value={(employeeDetails[index] as Employee)?.id_proof_type || ''}
                                        // {...register(`employeeDetails[${index}].id_proof_type`, { required: 'Select the Id Proof' })}
                                        onChange={(e) => {field.onChange(e);handleChange(index, 'id_proof_type', e.target.value);clearErrors(`employeeDetails[${index}].id_proof_type`)}}
                                        >
                                        <option value="">ID Proof Type</option>
                                        <option value="Adhar Card">Adhar Card</option>
                                        <option value="Pan Card">Pan Card</option>
                                        <option value="Voter ID">Voter ID</option>
                                        <option value="Driving License">Driving License</option>
                                      
                                        </select>
                                        )}
                                        />
                                         {getErrorMessage(index, 'id_proof_type') && (
                                <p style={{ color: 'red', fontSize: '10px' }}>{getErrorMessage(index, 'id_proof_type')}</p>
                            )}
                                        {/* {errors.id_proof_type && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.id_proof_type.message)}</p>} */}
                                        </div>
                                        <div className="flex sm:flex-row flex-col center w-full">
                                            <div className='grid sm:grid-rows-2'>
                                            <Controller
                                    name={`employeeDetails.${index}.id_proof_no`}
                                    control={control}
                                    // rules={{ required: 'Enter the Id No.' }}
                                    render={({ field }) => (
                                        <input
                                            id={`idCardNumber${index + 1}`}
                                            type="text"
                                            placeholder="ID Card Number"
                                            className="form-textarea"
                                            value={(employeeDetails[index] as Employee)?.id_proof_no|| ''}
                                            // {...register(`employeeDetails[${index}].id_proof_no`, { required: 'Enter the Id No.' })}
                                            onChange={(e) => {field.onChange(e);handleChange(index, 'id_proof_no', e.target.value);handleIdCardNumberChange(e, index);clearErrors(`employeeDetails[${index}].id_proof_no`)}}
                                            onKeyDown={(e) => {
                                                // Prevent entering extra digits after maxLength
                                                if (e.key.match(/[0-9]/) && (e.target as HTMLInputElement).value.length >= maxLength) {
                                                  e.preventDefault();
                                                }
                                              }}
                                        />
                                            )}
                                            />
                                    <div>
                                        {idCardNumberError && (
                                            <div style={{ color: 'red', fontSize: '10px' }}>{idCardNumberError}</div>
                                        )}
                                         {getErrorMessage(index, 'id_proof_no') && (
                                    <p style={{ color: 'red', fontSize: '10px' }}>{getErrorMessage(index, 'id_proof_no')}</p>
                                )}
                                         {/* {errors.id_proof_no && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.id_proof_no.message)}</p>} */}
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
                                        
                                        {idCardNumberError && (
                                            <div style={{color: 'red', fontSize: '9px'}}>{idCardNumberError}</div>
                                        )}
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
                                            <button type="submit" className="btn btn-primary mr-2"  >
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