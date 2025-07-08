import { Controller, useForm } from "react-hook-form";
import Select, { SingleValue } from "react-select";
import { API_BASE_URL } from "../../API";
import { Fragment, useEffect, useRef, useState } from "react";
import moment from "moment";
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import ReactGoogleAutocomplete from "react-google-autocomplete";
import { Dialog, Transition } from "@headlessui/react";
import IconX from "../../../components/Icon/IconX";
import React from "react";
import { nextDay } from "date-fns";

interface CityOption {
  value: string;
  key: string;
  label: string;
}
interface FormData {
  Location: string;
  nearby_location: string;
  check_in: string;
  check_out: string;
  Preferred: string;
  room_occupancy: string;
  number_of_days: string;
  remark: string;
  city_id: string;
  Is_editable: string;
}
type HotelFormProps = {
  OnSave: (name: string, data: FormData, step: number) => void;
  defaultData?: FormData;
  currentStep: number;
};
const Hotelform = React.memo(({ OnSave, defaultData, currentStep }: HotelFormProps) => {

  const access_token = localStorage.getItem('access_token');
  const [cityoptions, setcityOptions] = useState<CityOption[]>([]);
  const [InputError, setInputError] = useState<Partial<FormData>>({});
  const [selectedCityId, setSelectedCityId] = useState<string | null>(null); // State to store selected city ID
  const [Previewmodal, setPreviewModal] = useState(false);
  const [Isdisabled, setIsdisabled] = useState(false);
  const [Isedit, setIsedit] = useState(false);
  const [Showadd, Setshowadd] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors },
    clearErrors,
    control,
    setValue,
    watch,
  } = useForm();




  //Input values
  const [formData, setFormData] = useState<FormData>(defaultData || {
    number_of_days: '',
    Location: '',
    nearby_location: '',
    check_in: '',
    check_out: '',
    Preferred: '',
    room_occupancy: '',
    remark: '',
    city_id: '',
    Is_editable: '',
  });


  // Function to convert the date
  const convertDate = (inputDate: any) => {
    // Parse the input date and time string into a format that JavaScript can understand
    const [date, time, period] = inputDate.split(' ');

    const [day, month, year] = date.split('-');
    let [hours, minutes] = time.split(':');

    // Adjust hours based on AM/PM period
    if (period === 'PM' && hours !== '12') {
      hours = (parseInt(hours) + 12).toString();
    } else if (period === 'AM' && hours === '12') {
      hours = '00';
    }

    // Create a new Date object with the parsed components
    const formattedDate = new Date(`${year}-${month}-${day}T${hours}:${minutes}:00`);

    // Convert the date to the desired format
    return formattedDate.toString();
  }



  //share Data to parent
  const handleSave = () => {
    localStorage.removeItem('Hotel_formData');
    const Check_out = formData.check_out;
    // localStorage.setItem('Journey_Date',convertDate(Check_out));
    const formName = `Hotel`;
    const Activestep = currentStep;
    OnSave(formName, formData, Activestep); // send data to parent
  };

  useEffect(() => {
    if (defaultData) {
      setFormData(defaultData)
      if (defaultData?.Is_editable == '1') {
        setIsdisabled(true);
        setIsedit(true);
        Setshowadd(false);
      }

    }
  }, [defaultData]);

  const validate = () => {
    let valid = true;
    const error: Partial<FormData> = {};
    if (!formData.Location) {
      error.Location = 'Select Visiting City';
      valid = false;
    }
    if (!formData.room_occupancy) {
      error.room_occupancy = 'Select Room Occupancy';
      valid = false;
    }
    if (!formData.nearby_location) {
      error.nearby_location = 'Enter Near By Location';
      valid = false;
    }
    if (!formData.Preferred) {
      error.Preferred = 'Enter Preferred Hotel';
      valid = false;
    }
    if (!formData.remark) {
      error.remark = 'Enter Remark';
      valid = false;
    }
    handleInputChange('Is_editable','1');
    setInputError(error);
    if (valid) {
      setPreviewModal(true)
    }
  }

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

  const checkin_dateformat = (dateString: any) => {
    const date = new Date(dateString);

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const year = date.getFullYear();

    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12; // Convert 0 to 12 for 12-hour clock

    return `${day}-${month}-${year} ${hours}:${minutes} ${ampm}`;
  }
  // Get the default check-in date (6 hours from now)
  const getDefaultCheckIn = () => {
    // const storedDateStr = localStorage.getItem('Journey_Date');

    // if (storedDateStr) {
    //   const storedDate = new Date(storedDateStr);
    //   return new Date(storedDate.getTime() + 60 * 60 * 1000); // +1 hour
    // } else {
    const now = new Date();
    const sixHoursLater = new Date(now.getTime() + 2 * 60 * 60 * 1000);
    return roundToNearest15Minutes(sixHoursLater);
    // } // Default to now if nothing stored

  }


  // Pre-fill check-in and check-out when the component mounts
  useEffect(() => {
    if (defaultData?.check_in == null) {
      const defaultCheckIn = getDefaultCheckIn();
      const formattedCheckIn = formatDate(defaultCheckIn);

      // Set default check-in time
      setFormData((prevValues) => ({
        ...prevValues,
        check_in: formattedCheckIn,
      }));

      // Set default check-out time (1 hour after check-in)
      const checkOut = moment(formattedCheckIn, 'DD-MM-YYYY hh:mm A')
        .add(1, 'hour')
        .format('DD-MM-YYYY hh:mm A');
      setComputedDefaultCheckOut(checkOut);
      console.log(checkOut)
      // Set values for the form fields
      setFormData((prevValues) => ({
        ...prevValues,
        check_out: checkOut,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        check_in: defaultData?.check_in,
        check_out: defaultData?.check_out,
      }))
    }
  }, []);

  // Update minDateForCheckOut whenever check_in changes
  const minDateForCheckOut = formData.check_in
    ? new Date(moment(formData.check_in, 'DD-MM-YYYY hh:mm A').add(1, 'hour').toDate())
    : undefined;

  // Handle check-in and check-out changes
  const handleInputChange = (fieldName: string, value: string | Date) => {
    let newInputValues = { ...formData, [fieldName]: value };

    if (fieldName === 'check_in') {
      const newCheckInDate = moment(value, 'DD-MM-YYYY hh:mm A').toDate();
      const newCheckOutDate = new Date(newCheckInDate);
      newCheckOutDate.setHours(newCheckOutDate.getHours() + 1); // Add 1 hour for check-out
      newInputValues.check_out = formatDate(newCheckOutDate); // Update check-out
    }

    setFormData(newInputValues);
    localStorage.setItem('Hotel_formData', JSON.stringify(newInputValues));
  };
  useEffect(() => {
    const savedData = localStorage.getItem('Hotel_formData');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);
  function calculateHotelDays(checkIn: any, checkOut: any, checkoutHour: any) {
    const CHECKOUT_HOUR = checkoutHour; // Dynamic Checkout Time

    // Convert input format "DD-MM-YYYY HH:MM AM/PM" to Date object
    function parseDate(dateStr: any) {
      let [datePart, timePart, period] = dateStr.split(" ");
      let [day, month, year] = datePart.split("-").map(Number);
      let [hours, minutes] = timePart.split(":").map(Number);

      if (period.toUpperCase() === "PM" && hours !== 12) hours += 12;
      if (period.toUpperCase() === "AM" && hours === 12) hours = 0;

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
    if (formData.check_in && formData.check_out) {
      // const checkIn = moment(inputValues.check_in, 'DD-MM-YYYY hh:mm A').toISOString();
      // const checkOut = moment(inputValues.check_out, 'DD-MM-YYYY hh:mm A').toISOString();
      const checkIn = formData.check_in;
      const checkOut = formData.check_out;
      const checkoutHour = 12;

      const numberOfDays = calculateHotelDays(checkIn, checkOut, checkoutHour);

      setFormData((prevValues) => ({
        ...prevValues,
        number_of_days: numberOfDays.toString(),
      }));
    }
  }, [formData.check_in, formData.check_out, setFormData]);
  //Visiting City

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
        const formatted: CityOption[] = data.response.Cities.map((city: any) => ({
          key: city.id,
          value: city.name,
          label: city.name,
        }));
        setcityOptions(formatted);
      }
    } catch (error) {
      console.error('Error fetching cities:', error);
    }
  };

  const handleCityChange = (selectedOption: SingleValue<CityOption>, fieldName: keyof FormData) => {
    if (selectedOption) {
      setFormData({ ...formData, Location: selectedOption.value, city_id: selectedOption.key ?? '', });
      setSelectedCityId(selectedOption.key); // Store selected city ID

    } else {
      setFormData({ ...formData, Location: '', city_id: '', });
      setSelectedCityId(null); // Clear selected city ID when option is cleared
    }
    if (selectedOption) {
      setInputError((prev) => ({ ...prev, [fieldName]: '' }))
    }

  };

  //Near by location
  const handleSelect = async (field: keyof FormData, place: google.maps.places.PlaceResult) => {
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

    setFormData((prevValues) => ({
      ...prevValues,
      [field]: place.formatted_address || '',
      nearby_location: place.formatted_address || '',
    }));

    setInputError((prev) => ({
      ...prev,
      [field]: "",
    }))
  };

  // Styling 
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
      color: Isdisabled ? 'gray' : 'black',
    }),
  };

  //Date format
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
      const hour24 =
        meridian.toUpperCase() === 'PM' && hours !== 12
          ? hours + 12
          : meridian.toUpperCase() === 'AM' && hours === 12
            ? 0
            : hours;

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
  const formatForApi = (dateString: string) => {
    // Moment parsing and formatting to match the API's required format
    return moment(dateString, 'DD-MM-YYYY hh:mm A').format('YYYY-MM-DD HH:mm');
  };

  //handle clear
  const handleClear = () => {
    setPreviewModal(false);
  }

  //disable the Autocomplete field
   const NearRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (NearRef.current) {
      NearRef.current.disabled = Isdisabled;
    }
  }, [Isdisabled]);

  return (
    <>
      <div className="mb-5">
        <Transition appear show={Previewmodal} as={Fragment}>
          <Dialog as="div" open={Previewmodal} onClose={() => { }}>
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
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'> Visiting City</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.Location}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Room Occupancy</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.room_occupancy}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Check-in Date | Time</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formatDatePreview(formData.check_in)}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Check-out Date | Time</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formatDatePreview(formData.check_out)}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Near By Location</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.nearby_location}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Preferred Hotel</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.Preferred}</td>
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
                          className="btn btn-success button_color test2"
                          onClick={(handleSave)}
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

        <div className="bg-white space-y-6">
          <div className="grid lg:grid-cols-3 gap-1">
            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4">
                Visiting City<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <Controller
                    name="Location"
                    control={control}
                    rules={{ required: 'Select the City' }}
                    render={({ field }) => (
                      <Select
                        id="Location"
                        className={`Select input input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                        value={cityoptions.find((option) => option.value === formData.Location)}
                        onChange={(selectedOption: any) => {
                          handleCityChange(selectedOption, 'Location');
                          clearErrors('Location');
                          field.onChange(selectedOption);
                        }}
                        options={cityoptions}
                        isClearable
                        placeholder="--Select--"
                        classNamePrefix="select"
                        styles={selectStyles}
                        isDisabled={Isdisabled}
                      />
                    )}
                  />
                </div>
                {InputError.Location && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.Location}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4">
                Room Occupancy<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <select
                    id="room_occupancy"
                    className={`form-select input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                    value={formData.room_occupancy}
                    onChange={(e) => {
                      handleInputChange('room_occupancy', e.target.value);
                      clearErrors('room_occupancy');
                    }}
                    disabled={Isdisabled}
                  // onBlur={() => handleBlur('room_occupancy')}
                  >
                    <option>Select Room Occupany</option>
                    <option value="Single">Single</option>
                    <option value="Double">Double</option>
                    <option value="Triple">Triple</option>
                  </select>
                </div>
                {InputError.room_occupancy && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.room_occupancy}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4">
                Check-in Date|Time<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  {/* {defaultData?.check_in == null ? ( */}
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
                          className={`form-input input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                          value={formData.check_in}
                          onChange={(dates: any) => {
                            if (dates.length) {
                              const selectedDate = moment(dates[0]).format('DD-MM-YYYY hh:mm A');
                              handleInputChange('check_in', selectedDate);
                              field.onChange(selectedDate);
                            }
                          }}
                          disabled={Isdisabled}
                        />
                      )}
                    />
                  {/* ) : (
                    <div className="form-input input-length pt-1 text-gray-500">{(defaultData?.check_in)}</div>
                  )} */}
                </div>
                {InputError.check_in && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.check_in}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4">
                Check-out Date|Time<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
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
                        className={`form-input input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                        value={formData.check_out || computedDefaultCheckOut}
                        onChange={(dates) => {
                          if (dates.length) {
                            const selectedDate = moment(dates[0]).format('DD-MM-YYYY hh:mm A');
                            handleInputChange('check_out', selectedDate);
                            field.onChange(selectedDate);
                          }
                        }}
                        disabled={Isdisabled}
                      />
                    )}
                  />
                </div>
                {InputError.check_out && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.check_out}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4">
                Number of Nights<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <input
                    id="number_of_days"
                    className={`form-input input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                    value={formData.number_of_days || 1} // Default to 1 day if not calculated yet
                    // {...register('number_of_days', { required: 'Select the Room Occupancy' })}
                    onChange={(e) => {
                      handleInputChange('number_of_days', e.target.value);
                      clearErrors('number_of_days');
                    }}
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4">
                Near By Location<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <Controller
                    name="nearby_location"
                    control={control}
                    rules={{ required: 'Enter the Near By Location' }}
                    render={({ field }) => (
                      <ReactGoogleAutocomplete
                        apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                        id="nearby_location"
                        language="en"
                        className={`form-input input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                        defaultValue={formData.nearby_location}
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
                     ref={NearRef}
                      />
                    )}
                  />
                </div>
                {InputError.nearby_location && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.nearby_location}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4">
                Preferred Hotel<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <textarea
                    id="Preferred"
                    // type="text"
                    placeholder="Preferred Hotel"
                    className={`textarea input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                    value={formData.Preferred||''}
                    {...register('Preferred', { required: 'Enter the Preferred Hotel' })}
                    onChange={(e) => {
                      const value = e.target.value;
                      const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                      handleInputChange('Preferred', alphanumericValue);
                      // handleInputChange('Preferred', e.target.value);
                      clearErrors('Preferred');
                    }}
                    disabled={Isdisabled}
                  // onBlur={() => handleInputBlur('bookingReason')}
                  />
                </div>
                {InputError.Preferred && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.Preferred}</div>}
              </div>
            </div>
            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                Remark<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <input
                    id="Remark"
                    type="text"
                    placeholder="Remark"
                    className={`form-input input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                    value={formData.remark||''}
                    {...register('remark', { required: 'Enter the preferred Bus' })}
                    onChange={(e) => {
                      const value = e.target.value;
                      const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                      handleInputChange('remark', alphanumericValue);
                      clearErrors('remark');
                    }}
                    autoComplete='off'
                    disabled={Isdisabled}
                  />
                </div>
                {InputError.remark && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.remark}</div>}
              </div>
            </div>

          </div>
            {Isedit && !Showadd &&(
                        <div className="flex justify-end mt-1">

                            <button
                                type="button"
                                onClick={()=>{setIsdisabled(false) , Setshowadd(true)}}
                                className="btn btn-primary button_color text-white px-4 py-2 rounded"
                            >
                                Edit
                            </button>
                        </div>
                    )}

          {Showadd && (
            <div className="flex justify-end mt-1">

              <button
                type="button"
                onClick={validate}
                className="btn btn-primary button_color text-white px-4 py-2 rounded"
              >
                Add
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  )
});
export default Hotelform