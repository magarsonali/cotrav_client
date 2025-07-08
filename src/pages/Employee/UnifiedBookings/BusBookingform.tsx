import { ChangeEvent, Fragment, useEffect, useRef, useState } from "react";
import ReactGoogleAutocomplete from "react-google-autocomplete";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import Flatpickr from 'react-flatpickr';
import 'flatpickr/dist/flatpickr.css';
import { useSelector } from "react-redux";
import { IRootState } from "../../../store";
import { Dialog, Transition } from "@headlessui/react";
import IconX from "../../../components/Icon/IconX";
import React from "react";
import Swal from "sweetalert2";
interface FormData {
  pickupLocation: string;
  dropLocation: string;
  pickup_time_from: string;
  pickup_time_to: string;
  Preferred: string;
  busPriority_1: string;
  busPriority_2: string;
  busPriority_3: string;
  boarding: string;
  remark: string;
  time_range: string;
  Is_editable: string;
}
type BusFormProps = {
  OnSave: (name: string, data: FormData, step: number) => void;
  defaultData?: FormData;
  currentStep: number;

};
const Busform = React.memo(({ OnSave, defaultData, currentStep }: BusFormProps) => {
  const [Previewmodal, setPreviewModal] = useState(false);
  const [InputError, setInputError] = useState<Partial<FormData>>({});
  const [Isdisabled, setIsdisabled] = useState(false);
  const [Isedit, setIsedit] = useState(false);
  const [Showadd, Setshowadd] = useState(true);
  const [pickupdate, setpickupdate] = useState({});

  const isRtl = useSelector((state: IRootState) => state.themeConfig.rtlClass) === 'rtl' ? true : false;
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    control,
    watch,
    clearErrors,
  } = useForm();

  const [formData, setFormData] = useState<FormData>(defaultData || {
    pickupLocation: '',
    dropLocation: '',
    pickup_time_from: '',
    pickup_time_to: '',
    Preferred: '',
    busPriority_1: '',
    busPriority_2: '',
    busPriority_3: '',
    boarding: '',
    remark: '',
    time_range: '',
    Is_editable: '',
  });

  useEffect(() => {
    if (defaultData) {
      setFormData(defaultData);
      if (defaultData?.Is_editable == '1') {
        setIsdisabled(true);
        setIsedit(true);
        Setshowadd(false);
      }

    }
  }, [defaultData]);
  //DATA SHARE TO PARENT
  const handleSave = () => {
    localStorage.removeItem('Bus_formData');
    // localStorage.setItem('Journey_Date', formData.pickup_time_to);
    const formName = `Bus`;
    const ActiveStep = currentStep;
    OnSave(formName, formData, ActiveStep); // send data to parent
  };

  const validate = () => {
    let valid = true;
    const error: Partial<FormData> = {};
    if (!formData.pickupLocation) {
      error.pickupLocation = 'Enter Pickup Location';
      valid = false;
    }
    if (!formData.dropLocation) {
      error.dropLocation = 'Enter Drop Location';
      valid = false;
    }
    if (!formData.Preferred) {
      error.Preferred = 'Enter Preferred Bus';
      valid = false;
    }
    if (!formData.boarding) {
      error.boarding = 'Enter Boarding Point';
      valid = false;
    }
    if (!formData.pickup_time_from) {
      error.pickup_time_from = 'Select Pickup Time From';
      valid = false;
    }
    if (!formData.pickup_time_to) {
      error.pickup_time_to = 'Select Pickup Time To';
      valid = false;
    }
    if (!formData.busPriority_1) {
      error.busPriority_1 = 'Select Bus Priority';
      valid = false;
    }
    if (!formData.busPriority_3) {
      error.busPriority_2 = 'Select Bus Priority';
      valid = false;
    }
    if (!formData.busPriority_3) {
      error.busPriority_3 = 'Select Bus Priority';
      valid = false;
    }
    if (!formData.remark) {
      error.remark = 'Enter Remark';
      valid = false;
    }
    handleInputChange('Is_editable', '1');
    setInputError(error)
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
  }

  //format date
  const formatToYYYYMMDD_HHMMSS = (dateInput: string) => {
    const date = new Date(dateInput);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${year}-${month}-${day} ${hours}:${minutes}`;

  };

  //Handle Input
  const handleInputChange = async (name: keyof FormData, value: string) => {
    setFormData((prevData) => {
      const updatedData = { ...prevData, [name]: value };
      // Save to localStorage
      localStorage.setItem('Bus_formData', JSON.stringify(updatedData));
      return updatedData;
    });
    // Additional validation or logic here if needed
    if (name === 'pickup_time_from') {
      clearErrors('pickup_time_from');
    } else if (name === 'pickup_time_to') {
      clearErrors('pickup_time_to');
    }
    setInputError((prev) => ({
      ...prev,
      [name]: '',
    }));
    const from_date = formatToYYYYMMDD_HHMMSS(formData.pickup_time_from);
    const to_date = formatToYYYYMMDD_HHMMSS(formData.pickup_time_to);
    setFormData((prev) => ({
      ...prev,
      ['time_range']: `${to_date}::${from_date}`,
    }))


  };
  useEffect(() => {
    const savedData = localStorage.getItem('Bus_formData');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);
  const createHandleSelect = (field: 'pickupLocation' | 'dropLocation' | 'boarding', place: google.maps.places.PlaceResult) => {
    // setFormData((prevValues: any) => ({
    //   ...prevValues,
    //   [field]: place.formatted_address || '',
    // }));

    const PickcupLocationElement = document.getElementById('pickupLocation') as HTMLInputElement;
    const Pickup = PickcupLocationElement.value;
    setFormData((prev: any) => ({
      ...prev,
      ['pickupLocation']: Pickup,
    }))
    // setpickup(Pickup);
    // // console.log(pickup)
    const DropocationElement = document.getElementById('dropLocation') as HTMLInputElement;
    const Drop = DropocationElement.value;
    setFormData((prev: any) => ({
      ...prev,
      ['dropLocation']: Drop,
    }))
    // setdrop(Drop);
    // // console.log(drop)
    const BoardingElement = document.getElementById('boarding') as HTMLInputElement;
    const Boarding = BoardingElement.value;
    setFormData((prev: any) => ({
      ...prev,
      ['boarding']: Boarding,
    }))
    setInputError((prev: any) => ({
      ...prev,
      [field]: '',
    }))
  };

  //PICKUP DATE TIME
  const getCurrentDateTime = () => {
    const storedDateStr = localStorage.getItem('Journey_Date');

    if (storedDateStr) {
      const storedDate = new Date(storedDateStr);
      const plusOneHour = new Date(storedDate.getTime() + 60 * 60 * 1000);
      return plusOneHour;
    } else {
      return new Date(); // Default to now if nothing stored
    }
  };

  const onDateChange = (dates: any, dateStr: any, instance: any, field: any) => {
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

      const formattedDate = date;
      setpickupdate(formattedDate)
      handleInputChange('pickup_time_from', formattedDate);
      // console.log(formattedDate)

      field.onChange(formattedDate); // Call field.onChange with the formatted date
    }
  };

  const [minDateTo, setMinDateTo] = useState<any | null>(null);

  useEffect(() => {
    if (formData.pickup_time_from) {
      const minDate = formData.pickup_time_from;
      // Set the minDate to the same day as pickup_time_from
      // minDate.setHours(0, 0, 0, 0);
      setMinDateTo(minDate);
      // console.log(minDate);
    } else {
      setMinDateTo(null); // No min date if pickup_time_from is not set
    }
  }, [formData.pickup_time_from]);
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


  //handle clear 

  const handleClear = () => {
    setPreviewModal(false);
  }

  const pickup_dateformat = (dateString: any) => {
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

  //Disbale the Autocomplete fields
const pickupRef = useRef<HTMLInputElement | null>(null);
const dropRef = useRef<HTMLInputElement | null>(null);
const BoardingRef = useRef<HTMLInputElement | null>(null);

// Disable the inputs when Isdisabled is true
useEffect(() => {
  if (pickupRef.current) {
    pickupRef.current.disabled = Isdisabled;
  }
  if (dropRef.current) {
    dropRef.current.disabled = Isdisabled;
  }
  if (BoardingRef.current) {
    BoardingRef.current.disabled = Isdisabled;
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
                              <td className='mb-2 mr-2 preview text-xs title'>Pickup city</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.pickupLocation}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Drop City </td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.dropLocation}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Boarding Point</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.boarding}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Preferred Bus</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.Preferred}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Pickup Time From</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formatDatePreivew(formData.pickup_time_from)}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Pickup Time To</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formatDatePreivew(formData.pickup_time_to)}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Bus Priority 1</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.busPriority_1}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Bus Priority 2</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.busPriority_2}</td>
                            </tr>
                            <tr>
                              <td className='mb-2 mr-2 preview text-xs title'>Bus Priority 3</td>
                              <td className='mb-2 mr-2 preview text-xs'>{formData.busPriority_3}</td>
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
        <div className=" bg-white space-y-6">
          <div className="grid lg:grid-cols-3 gap-1">
            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                Pickup City<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <Controller
                    name="pickupLocation"
                    control={control}
                    rules={{ required: 'Enter the Pickup Location' }}
                    render={({ field }) => (
                      <ReactGoogleAutocomplete
                        apiKey="AIzaSyDhNKv2nSAgOoF7-O2zfQrgvYxSy4PDT2c"
                        language="en"
                        className={`form-input input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                        id="pickupLocation"
                        defaultValue={formData.pickupLocation}
                        // {...register('pickupLocation', { required: 'Enter the Pickup Location' })}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          handleInputChange('pickupLocation', e.target.value);
                          clearErrors('pickupLocation');
                        }}
                        // country="country:in|country:ca" // Limit to India and Canada (optional)
                        onPlaceSelected={(place) => {
                          field.onChange(place);
                          createHandleSelect('pickupLocation', place);
                        }}
                        options={{
                          types: ['geocode'],
                          componentRestrictions: { country: 'in' },
                        }}
                          ref={pickupRef}
                      />
                    )}
                  />
                </div>
                {InputError.pickupLocation && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.pickupLocation}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                Drop City<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <Controller
                    name="dropLocation"
                    control={control}
                    rules={{ required: 'Enter the Drop Location' }}
                    render={({ field }) => (
                      <ReactGoogleAutocomplete
                        apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                        language="en"
                        className={`form-input input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                        id="dropLocation"
                        defaultValue={formData.dropLocation}
                        // {...register('dropLocation', { required: 'Enter the Drop Location' })}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          handleInputChange('dropLocation', e.target.value);
                          clearErrors('dropLocation');
                        }}
                        // country="country:in|country:ca" // Limit to India and Canada (optional)
                        onPlaceSelected={(place) => {
                          field.onChange(place);
                          createHandleSelect('dropLocation', place);
                        }}
                        options={{
                          types: ['geocode'],
                          componentRestrictions: { country: 'in' },
                        }}
                         ref={dropRef}
                      />
                    )}
                  />

                </div>
                {InputError.dropLocation && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.dropLocation}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                Boarding Point<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <Controller
                    name="boarding"
                    control={control}
                    rules={{ required: 'Enter the Boarding Location' }}
                    render={({ field }) => (
                      <ReactGoogleAutocomplete
                        apiKey="AIzaSyCnfQ-TTa0kZzAPvcgc9qyorD34aIxaZhk"
                        language="en"
                        className={`form-input input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                        id="boarding"
                        defaultValue={formData.boarding}
                        // {...register('pickupLocation', { required: 'Enter the Pickup Location' })}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          handleInputChange('boarding', e.target.value);

                          clearErrors('boarding');
                        }}
                        // country="country:in|country:ca" // Limit to India and Canada (optional)
                        onPlaceSelected={(place) => {
                          field.onChange(place);
                          createHandleSelect('boarding', place);
                        }}
                        options={{
                          types: ['geocode'],
                          componentRestrictions: { country: 'in' },
                        }} 
                         ref={BoardingRef}
                      />
                    )}
                  />
                </div>
                {InputError.boarding && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.boarding}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                Preferred Bus<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <input
                    id="Preferred"
                    type="text"
                    placeholder="Preferred Bus"
                    className={`form-input input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                    value={formData.Preferred || ''}
                    {...register('Preferred', { required: 'Enter the preferred Bus' })}
                    onChange={(e) => {
                      const value = e.target.value;
                      const alphanumericValue = value.replace(/[^a-zA-Z0-9 ]/g, '');
                      handleInputChange('Preferred', alphanumericValue);
                      clearErrors('Preferred');
                    }}
                    disabled={Isdisabled}
                    autoComplete='off'
                  />
                </div>
                {InputError.Preferred && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.Preferred}</div>}
              </div>
            </div>


            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                Pickup Time From<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  
                    <Controller
                      name="pickup_time_from"
                      control={control}
                      defaultValue={defaultData?.pickup_time_from} // Default value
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
                            value={formData.pickup_time_from || value || defaultData?.pickup_time_from} // Set value once
                            placeholder="DD-MM-YYYY"
                            className={`form-input input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                            onChange={onChange} // Set onChange
                            onBlur={onBlur} // Set onBlur
                            name={name} // Set name
                            ref={ref} // Set ref
                            disabled={Isdisabled}
                          />
                        );
                      }}
                    />
                
                </div>
                {InputError.pickup_time_from && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.pickup_time_from}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                Pickup Time To<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <Controller
                    name="pickup_time_to"
                    control={control}
                    defaultValue=""
                    rules={{ required: 'Choose the Pickup Date' }}
                    render={({ field }) => (
                      <Flatpickr
                        data-enable-time
                        options={{
                          enableTime: true,
                          dateFormat: 'd-m-Y h:i K', // Update to 12-hour AM/PM format
                          time_24hr: false, // Use 12-hour format with AM/PM
                          position: isRtl ? 'auto right' : 'auto left',
                          minDate: minDateTo,
                        }}
                        value={formData.pickup_time_to ? new Date(formData.pickup_time_to) : undefined}
                        placeholder="DD-MM-YYYY"
                        className={`form-input input-length ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                        onChange={(dates2) => {
                          if (dates2.length) {
                            const selectedDate2 = dates2[0].toString(); // Raw Date object
                            handleInputChange('pickup_time_to', selectedDate2);
                            field.onChange(selectedDate2);
                          }
                        }}
                        disabled={Isdisabled}
                      />
                    )}
                  />
                </div>
                {InputError.pickup_time_to && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.pickup_time_to}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                Bus Type Priority 1<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <select
                    id="busPriority_1"
                    className={`form-select input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                    value={formData.busPriority_1}
                    {...register('busPriority_1', { required: ' Select Bus Priority' })}
                    onChange={(e) => {
                      handleInputChange('busPriority_1', e.target.value);
                      clearErrors('busPriority_1');
                    }}
                    disabled={Isdisabled}
                  >
                    <option value="">--Select--</option>
                    <option value="AC Seater">AC Seater</option>
                    <option value="AC Sleeper">AC Sleeper</option>
                    <option value="NON AC Seater">NON AC Seater</option>
                    <option value="NON AC Sleeper">NON AC Sleeper</option>
                  </select>
                </div>
                {InputError.busPriority_1 && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.busPriority_1}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                Bus Type Priority 2<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <select
                    id="busPriority_2"
                    className={`form-select input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                    value={formData.busPriority_2}
                    {...register('busPriority_2', { required: 'Select Bus Priority' })}
                    onChange={(e) => {
                      handleInputChange('busPriority_2', e.target.value);
                      clearErrors('busPriority_2');
                    }}
                    disabled={Isdisabled}
                  >
                    <option value="">--Select--</option>
                    <option value="AC Seater">AC Seater</option>
                    <option value="AC Sleeper">AC Sleeper</option>
                    <option value="NON AC Seater">NON AC Seater</option>
                    <option value="NON AC Sleeper">NON AC Sleeper</option>
                  </select>
                </div>
                {InputError.busPriority_2 && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.busPriority_2}</div>}
              </div>
            </div>

            <div className="flex flex-row items-center w-full gap-1 mt-2">
              <label htmlFor="horizontalEmail" className="w-1/4 ">
                Bus Type Priority 3<span className='text-red-500'>*</span>
              </label>
              <div className="sm:flex-row flex-col center w-full">
                <div className="autocomplete-container" style={{ position: 'relative' }}>
                  <select
                    id="busPriority_3"
                    className={`form-select input-length  ${Isdisabled ? 'bg-gray-100 text-gray-500':''}`}
                    value={formData.busPriority_3}
                    {...register('busPriority_3', { required: ' Select Bus Priority' })}
                    onChange={(e) => {
                      handleInputChange('busPriority_3', e.target.value);
                      clearErrors('busPriority_3');
                    }}
                    disabled={Isdisabled}
                  >
                    <option value="">--Select--</option>
                    <option value="AC Seater">AC Seater</option>
                    <option value="AC Sleeper">AC Sleeper</option>
                    <option value="NON AC Seater">NON AC Seater</option>
                    <option value="NON AC Sleeper">NON AC Sleeper</option>
                  </select>
                </div>
                {InputError.busPriority_3 && <div className='error sm:pl-[calc(-1%+0.3rem)] pl-0'>{InputError.busPriority_3}</div>}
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
                    value={formData.remark || ''}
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
          {Isedit && !Showadd && (
            <div className="flex justify-end mt-1">

              <button
                type="button"
                onClick={() => { setIsdisabled(false), Setshowadd(true) }}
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
export default Busform