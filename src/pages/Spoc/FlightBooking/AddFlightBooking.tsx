import React, { ChangeEvent, Fragment, useEffect, useRef, useState } from 'react';
import IconCode from '../../../components/Icon/IconCode';
import { Tab } from '@headlessui/react';
import ReactGoogleAutocomplete from 'react-google-autocomplete';
import { API_BASE_URL } from '../../API';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import { useForm, SubmitHandler, Controller, FieldErrors } from 'react-hook-form';
import Select, { ActionMeta, SingleValue } from 'react-select';
import Datetime from 'react-datetime';
import 'react-datetime/css/react-datetime.css';
import moment from 'moment';
import DateTimePicker from 'react-datetime-picker';
// import { Form, Input, useFormState } from 'informed';

interface InputState {
    spoc_comment: string;
    bookingReason: string;
    from_city: string;
    to_city: string;
    employee: string;
    numberOfDays: string;
    departure_date: string;
    Preferred: string;
    class: string;
    assessment_city: string;
    assessment_code: string;
    Trip_Type: string;
    Return_DateTime: string;
    people_name:string;
    people_contact:string;
    age:string;
    gender:string;
    id_proof_type:string;
    id_proof_no:string;
    employeeDetails: Employee[];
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
interface AssessmentOption {
    value: string;
    label: string;
  }
interface codeOption{
    value:string;
    label:string;
}

const AddTaxiBookings = () => {
    const [numberOfEmployees, setNumberOfEmployees] = useState(1);
    const navigate = useNavigate();
    // const formState = useFormState();
    const access_token = localStorage.getItem('access_token');
    const admin_id = localStorage.getItem('admin_id');
    const subgroup_id = localStorage.getItem('subgroup_id');
    const group_id = localStorage.getItem('group_id');
    const user_type = localStorage.getItem('userRole');
    const [code, setCode] = useState<Assessment[]>([]);
    const [asseCity, setAsseCity] = useState<Assessment_city[]>([]);
    const [employee, setEmployee] = useState<Employee[]>([]);
    // console.log(group_id);
    type EmployeeDetailsField = `employeeDetails.${number}.${keyof Employee}`;
    const [FromCity, setFromCity] = useState<string>('');
    const [ToCity, setToCity] = useState<string>('');
    const has_auth_level = localStorage.getItem('has_auth_level') == '1';
    const has_auth_level2 = localStorage.getItem('has_auth_level') == '0';
    const has_assessment_codes = localStorage.getItem('has_assessment_code') == '1';
    const Flight = localStorage.getItem('is_flight') == '0';
    // const [city, setCity] = useState<string>('');
    const {
        register,
        handleSubmit,
        formState: { errors },
        control,
        clearErrors,
      } = useForm<InputState>();    

    const handleSelect = (field: string, place: google.maps.places.PlaceResult) => {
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
        const value = localStorage.getItem('has_single_employee');
        setHasSingleEmployee(value !== null ? Number(value) : null);
    }, []);

    const [inputValues, setInputValues] = useState({
        spoc_comment: '',
        Return_DateTime: '',
        bookingReason: '',
        numberOfEmployees: '',
        employee: '',
        from_city: '',
        to_city: '',
        numberOfDays: '',
        departure_date: '',
        Preferred: '',
        class: '',
        boarding: '',
        assessment_city: '',
        assessment_code: '',
        card: '',
        Trip_Type: '',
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
    const handleDateChange2 = (newDate: moment.Moment | string | undefined) => {
        if (!newDate) {
            // Handle the case where newDate is undefined or null
            setInputValues((prevValues) => ({
                ...prevValues,
                departure_date: '', // Default value if needed
            }));
            clearErrors('departure_date');
            return;
        }

        // Convert to moment object if newDate is a string
        const date = typeof newDate === 'string' ? moment(newDate) : newDate;

        // Round the date to the nearest 5 minutes
        const roundedDate = date
            .clone()
            .minute(Math.round(date.minute() / 5) * 5)
            .second(0);

        // Update state with the rounded date in ISO 8601 format
        setInputValues((prevValues) => ({
            ...prevValues,
            departure_date: roundedDate.format('YYYY-MM-DDTHH:mm'),
        }));

        clearErrors('departure_date');
    };
    useEffect(() => {
        fetchCode();
    }, []);

    // Function to fetch codes
    const [codeoptions, setcodeOptions] = useState<codeOption[]>([])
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
    const handleCityChange = (selectedOption: SingleValue<AssessmentOption>, fieldName:string) => {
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
    const [employeeDetails, setEmployeeDetails] = useState<Array<Employee | {}>>([]);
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

    setSelectedEmployees((prevSelected) => {
        const updatedSelected = new Set(
            Array.from(prevSelected).filter((name, index) => index < num)
        );
        return updatedSelected;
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
const [idCardNumberError, setIdCardNumberError] = useState<string[]>([]);
const [maxLength, setMaxLength] =useState(Infinity);
const [contactErrors, setContactErrors] = useState<string[]>([]);
const [contactNumber, setContactNumber] = useState('');
  const [emperror, setempError] = useState('')
const handleValidSubmit = () => {
  let isContactValid = true;
  let isIdProofValid = true;
  let idCardNumberErrorTemp: React.SetStateAction<string[]> = [];

  employeeDetails.forEach((employee, index) => {
    const idProofType = (employeeDetails[index] as Employee)?.id_proof_type || '';
    const idCardNumber = (employeeDetails[index] as Employee)?.id_proof_no || '';

    let errorMessage = '';

    if (!idProofType) {
      isIdProofValid = false;
      errorMessage = `Please select an ID proof type for employee`;
    } else if (!idCardNumber) {
      isIdProofValid = false;
      errorMessage = `Please enter an ID card number for employee `;
    } else {
      switch (idProofType) {
        case 'Adhar Card':
                if (idCardNumber.length!== 12) {
                  isIdProofValid = false;
                  errorMessage = `Adhar card number for employee  must be 12 digits`;
                } else if (!/^[0-9]{12}$/.test(idCardNumber)) {
                  isIdProofValid = false;
                  errorMessage = `Please enter the ADHAR CARD no. in proper format for employee `;
                }
                break;
              case 'Pan Card':
                if (idCardNumber.length!== 10) {
                  isIdProofValid = false;
                  errorMessage = `Pan card number for employee  must be 10 characters`;
                } else if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(idCardNumber)) {
                  isIdProofValid = false;
                  errorMessage = `Please enter the PAN CARD no. in proper format for employee `;
                }
                break;
              case 'Voter ID':
                if (idCardNumber.length!== 10) {
                  isIdProofValid = false;
                  errorMessage = `Voter ID number for employee must be 10 digits`;
                } else if (!/^[A-Z]{3}[0-9]{7}$/.test(idCardNumber)) {
                  isIdProofValid = false;
                  errorMessage = `Please enter the VOTER ID no. in proper format for employee `;
                }
                break;
              case 'Driving License':
                if (idCardNumber.length < 6 || idCardNumber.length > 15) {
                  isIdProofValid = false;
                  errorMessage = `Driving license number for employee  must be between 6 and 15 characters`;
                } else if (!/^[A-Z]{2}[0-9]{2}[0-9]{11}$/.test(idCardNumber)) {
                  isIdProofValid = false;
                  errorMessage = `Please enter the DRIVING LICENSE no. in proper format for employee`;
                }
                break;
        default:
          isIdProofValid = false;
          errorMessage = `Select ID proof type for employee ${index + 1}`;
      }
    }

    idCardNumberErrorTemp[index] = errorMessage;
  

  

    
const contactNumber = (employeeDetails[index] as Employee)?.people_contact || '';
    // console.log(contactNumber);
    if (contactNumber.length !== 10) {
      isContactValid = false;
      setContactErrors((prevErrors: any) => [...prevErrors, `Contact number  should be exactly 10 digits`]);
      
    } 
    else {
    //   isContactValid=true;
      setContactErrors((prevErrors: any) => [...prevErrors, '']);
    //   isContactValid=true;
    }
  });
 
  setIdCardNumberError(idCardNumberErrorTemp);
  if (!isContactValid || !isIdProofValid) {
    // Prevent form submission if either ID proof or contact number validation fails
    return false;
  }
  return isContactValid && isIdProofValid;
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

    const OnSubmit  = async () => {
        // e.preventDefault();
        // const isContactValid = validateContactNumber(contactNumber);
        const isValid = handleValidSubmit();
      
        if (!isValid) {
          setErrorMessage('Please fix the errors before submitting the form.');
          return;
        }
        try {
            if (hasSingleEmployee === 0) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    // console.log(access_token);
                    // const token ='f1f3402b6adbcf051f458ade9733abbd';

                    // const user_type  ='userRole';
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('admin_id', admin_id);
                    formData.append('user_type', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('from_city', FromCity);
                    formData.append('to_city', ToCity);
                    formData.append('departure_date', inputValues.departure_date);
                    formData.append('spoc_comment', inputValues.spoc_comment);
                    formData.append('preferred_flight', inputValues.Preferred);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);
                    formData.append('trip_type', inputValues.Trip_Type);
                    formData.append('seat_type', selectClass);
                    formData.append('return_date', inputValues.Return_DateTime);
                    formData.append('no_of_seats', numberOfEmployees.toString());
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
                    // console.log(inputValues.pickupDateTime);
                    const confirmation = await Swal.fire({
                        title: 'Confirm Booking',
                        text: 'Are you sure you want to Add this booking?',
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#d33',
                        cancelButtonColor: '#3085d6',
                        confirmButtonText: 'Yes!',
                        customClass: 'sweet-alerts',
                    });

                    if (confirmation.isConfirmed) {
                        // console.log(inputValues.pickupDateTime);
                        const response = await fetch(`${API_BASE_URL}/flights/addFlightBooking`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData.toString(),
                        });

                        const data = await response.json();
                        // console.log(data);
                        if (response.ok && data.success === '1') {
                            const message = data.response.Message;

                            navigate('/Spoc/Flight', { state: { message } });
                        } else {
                            const message2 = data.error;
                            navigate('/Spoc/Flight', { state: { message2 } });
                        }
                        //   console.log(data);
                    }
                }
            }
            if (hasSingleEmployee === 1) {
                if (access_token && admin_id && subgroup_id && group_id && user_type) {
                    // console.log(access_token);
                    // const token ='f1f3402b6adbcf051f458ade9733abbd';

                    // const user_type  ='userRole';
                    const formData = new URLSearchParams();
                    formData.append('access_token', access_token);
                    formData.append('has_single_employee', hasSingleEmployee.toString());
                    formData.append('admin_id', admin_id);
                    formData.append('user_type', user_type);
                    formData.append('group_id', group_id);
                    formData.append('subgroup_id', subgroup_id);
                    formData.append('reason_booking', inputValues.bookingReason);
                    formData.append('from_city', inputValues.from_city);
                    formData.append('to_city', inputValues.to_city);
                    formData.append('departure_date', inputValues.departure_date);
                    formData.append('spoc_comment', inputValues.spoc_comment);
                    formData.append('preferred_flight', inputValues.Preferred);
                    formData.append('ass_code', inputValues.assessment_code);
                    formData.append('assessment_city', inputValues.assessment_city);

                    const confirmation = await Swal.fire({
                        title: 'Confirm Booking',
                        text: 'Are you sure you want to Add this booking?',
                        icon: 'warning',
                        showCancelButton: true,
                        confirmButtonColor: '#d33',
                        cancelButtonColor: '#3085d6',
                        confirmButtonText: 'Yes!',
                    });

                    if (confirmation.isConfirmed) {
                        // console.log(inputValues.pickupDateTime);
                        const response = await fetch(`${API_BASE_URL}/flights/addFlightBooking`, {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/x-www-form-urlencoded',
                            },
                            body: formData.toString(),
                        });

                        const data = await response.json();
                        console.log(data);
                        if (response.ok && data.success === '1') {
                            const message = data.response.Message;

                            navigate('/Spoc/Flight', { state: { message } });
                        } else {
                            const message2 = data.error;
                            navigate('/Spoc/Flight', { state: { message2 } });
                        }
                    } //   console.log(data);
                }
            }
        } catch (error) {
            console.error('Error adding booking:', error);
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

  const getErrorMessage = (index: number, field: keyof Employee) => {
    const fieldError = errors.employeeDetails?.[index]?.[field];
    return fieldError ? String(fieldError.message) : null;
};



return (
        <div className="panel" id="justify_pills">
            <h5 className="text-sm font-semibold dark:text-white-light ml-2 text-center">ADD FLIGHT BOOKINGS</h5>

            <form className="space-y-2 p-5 center "  onSubmit={handleSubmit(OnSubmit)} >
                
                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Trip Type<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select
                                id="Trip_Type"
                                className="form-select text-white-dark"
                                {...register('Trip_Type', { required: 'Select the Trip type' })}
                                onChange={(e) => {handleInputChange('Trip_Type', e.target.value);clearErrors('Trip_Type')}}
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
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Departure Datetime<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                        <Controller
                                name="departure_date"
                                control={control}
                                defaultValue="" // Default value should be an empty string if the field is required
                                rules={{ required: 'Choose the Pickup Date' }}
                                render={({ field }) => (
                                    <Datetime
                                        {...field}
                                        value={field.value ? moment(field.value) : undefined}
                                        onChange={(newDate) => {
                                            handleDateChange2(newDate);
                                            field.onChange(newDate); // Ensure react-hook-form is updated
                                        }}
                                        dateFormat="YYYY-MM-DD"
                                        timeFormat="HH:mm"
                                        timeConstraints={{ minutes: { min: 0, max: 59, step: 5 } }}
                                        inputProps={{ className: 'form-input', placeholder: 'yyyy-mm-dd HH:mm' }}
                                    />
                                )}
                            />
                               {errors.departure_date && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.departure_date.message)}</p>}
                        </div>
                    </div>
                    

                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Select Class<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <select id="class" 
                            className="form-select text-white-dark" 
                            {...register('class', { required: 'Select the Class' })}
                            onChange={(e) => {handleSelectClass(e.target.value);clearErrors('class')}} 
                            >
                                <option value="">--Select--</option>
                                <option value="Economy">Economy</option>
                                <option value="Premiun Economy">Premiun Economy</option>
                                <option value="Business">Business</option>
                            </select>
                            {errors.class && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.class.message)}</p>}
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Comment<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <textarea
                                id="spoc_comment"
                                placeholder="Any Comment Regarding To Flight Time"
                                className="textarea"
                                value={inputValues.spoc_comment}
                                {...register('spoc_comment', { required: 'Enter your Opinion' })}
                                onChange={(e) => {handleInputChange('spoc_comment', e.target.value);clearErrors('spoc_comment')}}
                                // onBlur={() => handleInputBlur('spoc_comment')}
                                
                            />
                               {errors.spoc_comment && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.spoc_comment.message)}</p>}
                        </div>
                    </div>
                </div>

                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            From City<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                        <Controller
                        name="from_city"
                        control={control}
                        rules={{ required: 'Select the City' }}
                        render={({ field }) => (
                            <ReactGoogleAutocomplete
                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                language="en"
                                className="form-input"
                                onPlaceSelected={(place) =>{field.onChange(place); handleSelect('from_city', place)}}
                                // options={{
                                //     types: ['(cities)'],
                                //     componentRestrictions: { country: 'in' },
                                // }}
                                onChange={()=> {clearErrors('from_city')}}
                            />
                        )}
                        />
                           {errors.from_city && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.from_city.message)}</p>}
                            {/* <div className="error test2 text-danger">{errors.from_city}</div> */}
                        </div>
                    </div>
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            Preferred Flight<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                            <input
                                id="Preferred"
                                type="text"
                                placeholder="Preferred Flight"
                                className="textarea"
                                value={inputValues.Preferred}
                                {...register('Preferred', { required: 'Enter the Preferred Flight' })}
                                onChange={(e) => {handleInputChange('Preferred', e.target.value);clearErrors('Preferred')}}
                                
                                // onBlur={() => handleInputBlur('Preferred')}
                            />
                               {errors.Preferred && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.Preferred.message)}</p>}
                            {/* <div className="error test2 text-danger">{errors.Preferred}</div> */}
                        </div>
                    </div>
                   
                </div>

                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    <div className="flex sm:flex-row flex-col center">
                        <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                            To City<span>*</span>
                        </label>
                        <div className="sm:flex-row flex-col center w-full">
                        <Controller
                        name="to_city"
                        control={control}
                        rules={{ required: 'Select the City' }}
                        render={({ field }) => (
                            <ReactGoogleAutocomplete
                                apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                                language="en"
                                className="form-input"
                                onPlaceSelected={(place) =>{field.onChange(place); handleSelect2('to_city', place)}}
                                onChange={()=> {clearErrors('to_city')}}
                                options={{
                                    types: ['(cities)'],
                                    componentRestrictions: { country: 'in' },
                                }}
                                

                            />
                        )}
                        />
                           {errors.to_city && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.to_city.message)}</p>}
                            {/* <div className="error test2 text-danger">{errors.to_city}</div> */}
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
                            {/* <div className="error test2 text-danger">{errors.bookingReason}</div> */}
                        </div>
                    </div>
                </div>
                {has_assessment_codes && (
                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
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
                            onChange={(selectedOption)=>{handleCityChange(selectedOption,'assessment_city');field.onChange(selectedOption);clearErrors('assessment_city')}}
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
                            onChange={(selectedOption)=>{handleCodeChange(selectedOption,'assessment_code');clearErrors('assessment_code');field.onChange(selectedOption)}}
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
                    
                </div>
                )}
                <div className="grid lg:grid-cols-2 p-2 gap-5 Add_form">
                    
                    {Return && (
                        <div className="flex sm:flex-row flex-col center">
                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                Return Datetime<span>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <input
                                    id="Return_DateTime"
                                    type="datetime-local"
                                    className="form-input"
                                    value={inputValues.Return_DateTime}
                                    {...register('Return_DateTime', { required: 'Choose the Return Date' })}
                                    onChange={(e) => {handleInputChange('Return_DateTime', e.target.value);clearErrors('Return_DateTime')}}
                                    // onBlur={() => handleInputBlur('Return_DateTime')}
                                    
                                />
                                   {errors.Return_DateTime && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.Return_DateTime.message)}</p>}
                            </div>
                        </div>
                    )}
                    {hasSingleEmployee === 0 && (
                        <div className="flex sm:flex-row flex-col center">
                            <label htmlFor="horizontalEmail" className="mb-0 label_width sm:ltr:mr-2 rtl:ml-2">
                                Number Of Employee<span>*</span>
                            </label>
                            <div className="sm:flex-row flex-col center w-full">
                                <select id="ctnSelect1" className="form-select text-white-dark" onChange={(e) => handleNumberOfEmployeesChange(e.target.value)} required>
                                    
                                     
                                <option value="1">1</option>
                                    <option value="2">2</option>
                                    <option value="3">3</option>
                                    <option value="4">4</option>
                                    <option value="5">5</option>
                                    <option value="6">6</option>
                                    <option value="7">7</option>
                                    <option value="8">8</option>
                                    <option value="9">9</option>
                                </select>
                            </div>
                        </div>
                    )}
                </div>
                <hr />
                <br />
                {hasSingleEmployee === 0 && numberOfEmployees > 0 && (
                    <>
                        <div>
                            <h5 className="text-sm font-semibold dark:text-white-light ml-2 text-center">EMPLOYEE DETAILS</h5>
                        </div>
                        <br />
                        <div className="grid lg:grid-cols-1 p-2 Add_form space-y-2 ">
                        {[...Array(numberOfEmployees)].map((_, index) => (
                            <div key={index} className="flex sm:flex-row flex-col center">
                                <label htmlFor={`horizontalEmail${index + 1}`} className="mb-0 label_width_employee sm:ltr:mr-2 rtl:ml-2">
                                    Employee {index + 1}
                                    <span>*</span>
                                </label>
                                <div className="grid lg:grid-cols-6 w-full">
                                    <div>
                                    <Controller
                                    name={`employeeDetails[${index}].people_name` as EmployeeDetailsField}
                                    control={control}
                                    // defaultValue={(employeeDetails[index] || {}).people_name || ''}
                                    rules={{ required: 'Select the Employee' }}
                                    render={({ field }) => (
                                    <select
                                        id={`employee${index + 1}`}
                                        className="form-select text-white-dark"
                                        value={(employeeDetails[index] as Employee)?.people_name || ''}
                                        // {...register(`employeeDetails[${index}].people_name`, { required: 'Select the Employee' })}
                                        onChange={(e) => {handleEvent(index, e.target.value);clearErrors(`employeeDetails[${index}].people_name` as EmployeeDetailsField);field.onChange(e)}}
                                        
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
                                    {/* {(employeeDetails[index] as Employee)?.people_name === '' && errors.people_name && (
                                    <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.people_name.message)}</p>
                                    )} */}
                                      {getErrorMessage(index, 'people_name') && (
                                <p style={{ color: 'red', fontSize: '10px' }}>{getErrorMessage(index, 'people_name')}</p>
                            )}
                                     {/* {errors.people_name && (
                                    <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.people_name.message)}</p>
                                    )} */}
                                    </div>
                                    <div className="sm:flex-row flex-col center w-full">
                                        
                                        <input
                                            id={`contact_number${index + 1}`}
                                            type="text"
                                            placeholder="Contact Number"
                                            className="form-input"
                                            value={(employeeDetails[index] as Employee)?.people_contact || ''}
                                            {...register(`employeeDetails[${index}].people_contact` as EmployeeDetailsField, { required: 'Enter the Contact No.', })}
                                            onChange={(e) => { handleChange(index, 'people_contact', e.target.value);setContactNumber(e.target.value);clearErrors(`employeeDetails[${index}].people_contact` as EmployeeDetailsField) ;}}
                                            onKeyPress={handleKeypress}
                                            
                                        />
                                      
                                        {contactErrors[index] && (
                                        <div style={{ color: 'red', fontSize: '10px' }}>{contactErrors[index]}</div>
                                        )}
                                           {errors.people_contact && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.people_contact.message)}</p>}
                                    </div>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <input
                                            id={`Age${index + 1}`}
                                            type="text"
                                            placeholder="Age Of Passenger"
                                            className="form-input"
                                            value={(employeeDetails[index] as Employee)?.age || ''}
                                            {...register(`employeeDetails[${index}].age` as EmployeeDetailsField, { required: 'Enter the Age' })}
                                            onChange={(e) => {handleChange(index, 'age', e.target.value);clearErrors(`employeeDetails[${index}].age` as EmployeeDetailsField)}}
                                            onKeyDown={(e) => {
                                                const key = e.key;
                                                const value = (e.target as HTMLInputElement).value;
                                                
                                                // Allow digits, backspace, and delete keys
                                                if (!/^[0-9]$/.test(key) && key !== 'Backspace' && key !== 'Delete') {
                                                  e.preventDefault();
                                                } else if (/^[0-9]$/.test(key) && value.length >= 2 && (e.target as HTMLInputElement).selectionStart === (e.target as HTMLInputElement).selectionEnd) {
                                                  e.preventDefault();
                                                }
                                              }}
                                        />
                                         {(employeeDetails[index] as Employee)?.age === '' && errors.age && (
                                            <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.age.message)}</p>
                                            )}
                                           {/* {errors.age && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.age.message)}</p>} */}
                                    </div>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <select
                                            id={`gender${index + 1}`}
                                            className="form-select text-white-dark"
                                            value={(employeeDetails[index] as Employee)?.gender || ''}
                                            {...register(`employeeDetails[${index}].gender` as EmployeeDetailsField, { required: 'Select the Gender' })}
                                            onChange={(e) => {handleChange(index, 'gender', e.target.value);clearErrors(`employeeDetails[${index}].gender`as EmployeeDetailsField)}}
                                        
                                        >
                                            <option value="">Gender</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                        {(employeeDetails[index] as Employee)?.gender === '' && errors.gender && (
                                        <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.gender.message)}</p>
                                        )}
                                        {/* {errors.gender && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.gender.message)}</p>} */}
                                    </div>
                                    <div className="sm:flex-row flex-col center w-full">
                                        <select
                                            id={`idProofType${index + 1}`}
                                            className="form-select text-white-dark"
                                            value={(employeeDetails[index] as Employee)?.id_proof_type || ''}
                                            {...register(`employeeDetails[${index}].id_proof_type` as EmployeeDetailsField, { required: 'Select the Id Proof' })}
                                            onChange={(e) => {handleChange(index, 'id_proof_type', e.target.value),clearErrors(`employeeDetails[${index}].id_proof_type` as EmployeeDetailsField)}}
                                            
                                        >
                                            <option value="">ID Proof Type</option>
                                            <option value="Adhar Card">Adhar Card</option>
                                            <option value="Pan Card">Pan Card</option>
                                            <option value="Voter ID">Voter ID</option>
                                            <option value="Driving License">Driving License</option>
                                        </select>
                                        {/* {(employeeDetails[index] as Employee)?.id_proof_type === '' && errors.id_proof_type && (
                                            <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.id_proof_type.message)}</p>
                                        )}   */}
                                        {/* {errors.id_proof_type && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.id_proof_type.message)}</p>} */}
                                    </div>
                                    <div className="flex sm:flex-row flex-col center w-full">
                                            <div className='grid sm:grid-rows-2'>
                                        <input
                                            id={`idCardNumber${index + 1}`}
                                            type="text"
                                            placeholder="ID Card Number"
                                            className="form-textarea"
                                            value={(employeeDetails[index] as Employee)?.id_proof_no|| ''}
                                            {...register(`employeeDetails[${index}].id_proof_no` as  EmployeeDetailsField, { required: 'Enter the Id No.' })}
                                            onChange={(e) =>{ handleChange(index, 'id_proof_no', e.target.value);handleIdCardNumberChange(e, index);clearErrors(`employeeDetails[${index}].id_proof_no` as EmployeeDetailsField)}}
                                            
                                            maxLength={maxLength}
                                            onKeyDown={(e) => {
                                              // Prevent entering extra digits after maxLength
                                              if (e.key.match(/[0-9]/) && (e.target as HTMLInputElement).value.length >= maxLength) {
                                                e.preventDefault();
                                              }
                                            }}
                                            
                                        />
                                        <div>
                                        {/* {(employeeDetails[index] as Employee)?.id_proof_no === '' && idCardNumberError && (
                                        <div style={{ color: 'red', fontSize: '10px' }}>{idCardNumberError}</div>
                                        )} */}
                                         {idCardNumberError[index] && (
                                        <div style={{ color: 'red', fontSize: '10px' }}>
                                            {idCardNumberError[index]}
                                        </div>
                                        )}
                                         {/* {(employeeDetails[index] as Employee)?.id_proof_no === '' && errors.id_proof_no && (
                                            <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.id_proof_no.message)}</p>
                                        )} */}
                                        
                                           {/* {errors.id_proof_no && <p style={{ color: 'red', fontSize: '10px' }}>{String(errors.id_proof_no.message)}</p>} */}
                                        </div>
                                        </div>
                                        </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="grid lg:grid-cols-3 p-2 gap-5"></div>
                </>
            )}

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

export default AddTaxiBookings;
