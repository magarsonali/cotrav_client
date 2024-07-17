import { lazy } from 'react';

const Index = lazy(() => import('../pages/Index'));
//ADMIN
const Admindashboard =lazy (() => import('../pages/Admin/AdminDashboard'));
const AdminTaxi = lazy(() => import('../pages/Admin/TaxiBooking/Taxi'));
const AdminAssignedTaxi= lazy(() => import ('../pages/Admin/TaxiBooking/ActiveAssignedTaxiDetail'));
const AdminUnassignedTaxi= lazy(() => import ('../pages/Admin/TaxiBooking/TaxiDetails'));
const AdminArchivedTaxi= lazy(() => import ('../pages/Admin/TaxiBooking/ArchivedTaxiDetail'));
const AdminCancelledTaxi= lazy(() => import ('../pages/Admin/TaxiBooking/CancelledTaxiDetail'));
const AdminPendingSpocTaxi= lazy(() => import ('../pages/Admin/TaxiBooking/PendingSpocApproverTaxiDetail'));
const AdminPendingAdminTaxi= lazy(() => import ('../pages/Admin/TaxiBooking/PendingAdminApproverTaxiDetail'));
const AdminClearForBillingTaxi= lazy(() => import ('../pages/Admin/TaxiBooking/ClearForBillingTaxiDetail'));
const AdminUnderCorreactionTaxi= lazy(() => import ('../pages/Admin/TaxiBooking/UnderCorreactionTaxiDetail'));
const AdminUnpaidTaxi= lazy(() => import ('../pages/Admin/TaxiBooking/UnpaidTaxiDetail'));
const AdminPaidTaxi= lazy(() => import ('../pages/Admin/TaxiBooking/PaidTaxiDetail'));
const AdminSearchTaxi= lazy(() => import ('../pages/Admin/TaxiBooking/Search'));

const AdminBus = lazy(() => import('../pages/Admin/BusBooking/Bus'));
const AdminAssignedBus = lazy (() => import('../pages/Admin/BusBooking/ActiveAssignedBusDetail'));
const AdminUnassignedBus =lazy (() => import('../pages/Admin/BusBooking/Bus Details'));
const AdminArchivedBus =lazy (() => import ('../pages/Admin/BusBooking/ArchivedBusDetail'));
const AdminCancelledBus = lazy (() => import('../pages/Admin/BusBooking/CancelledBusDetail'));
const AdminPendingAdminBus = lazy(() => import('../pages/Admin/BusBooking/PendingAdminApprovalBusDetail'));
const AdminPendingSpocBus = lazy(() => import('../pages/Admin/BusBooking/PendingSpocApprovalBusDetail'));
const AdminClearForBillingBus = lazy(() => import('../pages/Admin/BusBooking/ClearForBillingBusDetail'));
const AdminUnderCorreactionBus = lazy(() => import('../pages/Admin/BusBooking/UnderCorreactionBusDetail'));
const AdminUnPaidBus = lazy(() => import('../pages/Admin/BusBooking/UnpaidBusDetail'));
const AdminPaidBus = lazy(() => import('../pages/Admin/BusBooking/PaidBusDetail'));
const AdminSearchBus= lazy(() => import ('../pages/Admin/BusBooking/SearchBus'));
// const AdminSerchBusDetails = lazy(()=> import('../pages/Admin/BusBooking/SerachBusDetails'));

const AdminTrain = lazy(() => import('../pages/Admin/TrainBooking/Train'));
const AdminAssignedTrain = lazy (() => import('../pages/Admin/TrainBooking/ActiveAssignedTrainDetail'));
const AdminUnassignedTrain =lazy (() => import('../pages/Admin/TrainBooking/TrainDetails'));
const AdminArchivedTrain =lazy (() => import ('../pages/Admin/TrainBooking/ArchivedTrainDetail'));
const AdminCancelledTrain= lazy (() => import('../pages/Admin/TrainBooking/CancelledTrainDetail'));
const AdminPendingAdminTrain= lazy(() => import('../pages/Admin/TrainBooking/PendingAdminApprovalTrainDetail'));
const AdminPendingSpocTrain = lazy(() => import('../pages/Admin/TrainBooking/PendingSpocApprovalTrainDetail'));
const AdminClearForBillingTrain = lazy(() => import('../pages/Admin/TrainBooking/ClearForBillingTrainDetail'));
const AdminUnderCorreactionTrain = lazy(() => import('../pages/Admin/TrainBooking/UnderCorreactionTraindetail'));
const AdminUnpaidTrain = lazy(() => import('../pages/Admin/TrainBooking/UnpaidTrainDetail'));
const AdminPaidTrain = lazy(() => import('../pages/Admin/TrainBooking/PaidTraindetail'));
const AdminSearchTrain= lazy(() => import ('../pages/Admin/TrainBooking/SearchTrain'));
// const AdminSearchTrainDetails =lazy(()=> import('../pages/Admin/TrainBooking/SearchTrainDeatils'));

const AdminHotel = lazy(() => import('../pages/Admin/HotelBooking/Hotel'));
const AdminAssignedHotel = lazy (() => import('../pages/Admin/HotelBooking/ActiveAssignedHoteldetail'));
const AdminUnassignedHotel=lazy (() => import('../pages/Admin/HotelBooking/ActiveUnassignedHotelDetail'));
const AdminArchivedHotel =lazy (() => import ('../pages/Admin/HotelBooking/ArchivedHotelDetail'));
const AdminCancelledHotel = lazy (() => import('../pages/Admin/HotelBooking/CancelledHoteldetail'));
const AdminPendingAdminHotel= lazy(() => import('../pages/Admin/HotelBooking/PendingAdminHotelDetail'));
const AdminPendingSpocHotel = lazy(() => import('../pages/Admin/HotelBooking/PendingSpocHotelDetail'));
const AdminClearForBillingHotel = lazy(() => import('../pages/Admin/HotelBooking/ClearForBillingHotelDetail'));
const AdminUnderCorreactionHotel = lazy(() => import('../pages/Admin/HotelBooking/UnderCorreactionHotelDetail'));
const AdminUnPaidHotel = lazy(() => import('../pages/Admin/HotelBooking/UnpaidHotelDetail'));
const AdminPaidHotel = lazy(() => import('../pages/Admin/HotelBooking/PaidHotelDetail'));
const AdminSearchHotel= lazy(() => import ('../pages/Admin/HotelBooking/SearchHotel'));

const AdminFlight = lazy(() => import('../pages/Admin/FlightBooking/Flight'));
const AdminAssignedFlight = lazy (() => import('../pages/Admin/FlightBooking/ActiveAssignedFlightDetail'));
const AdminUnassignedFlight =lazy (() => import('../pages/Admin/FlightBooking/ActiveUnassignedFlightDetail'));
const AdminArchivedFlight =lazy (() => import ('../pages/Admin/FlightBooking/ArchivedFlightDetail'));
const AdminCancelledFlight= lazy (() => import('../pages/Admin/FlightBooking/CancelledFlightDetail'));
const AdminPendingAdminFlight= lazy(() => import('../pages/Admin/FlightBooking/PendingSpocFlightDetail'));
const AdminPendingSpocFlight= lazy(() => import('../pages/Admin/FlightBooking/PendingAdminApprovalFlightDetail'));
const AdminClearForBillingFlight = lazy(() => import('../pages/Admin/FlightBooking/ClearForBillingFlightDetail'));
const AdminUnderCorreactionFlight = lazy(() => import('../pages/Admin/FlightBooking/UnderCorreactionFlightDeatil'));
const AdminUnPaidFlight = lazy(() => import('../pages/Admin/FlightBooking/UnpaidFlightDetail'));
const AdminPaidFlight = lazy(() => import('../pages/Admin/FlightBooking/PaidFlightDetail'));
const AdminSearchFlight= lazy(() => import ('../pages/Admin/FlightBooking/SearchFlight'));

const AdminAssessmentCode = lazy (() => import('../pages/Admin/AssessmentCode'));
const AdminBill = lazy (() => import('../pages/Admin/Bill'));
const AdminEmployee = lazy (() => import('../pages/Admin/Employee'));
const AdminGroup = lazy (() => import('../pages/Admin/Group'));
const AdminMeal = lazy (() => import('../pages/Admin/Meal'));
const AdminRates = lazy (() => import('../pages/Admin/Rates'));
const AdminSubGroup = lazy (() => import('../pages/Admin/SubGroup'));
const AdminTaxiEmployee = lazy (() => import('../pages/Admin/TaxiEmployee'));
const AdminSpoc = lazy (() => import('../pages/Admin/Spoc'));
//SPOC 
const Dashborad_spoc = lazy(() => import('../pages/Spoc/Dashborad'));
const Spoc_Taxi = lazy(() => import('../pages/Spoc/TaxiBooking/Taxi'));
const Spoc_AssignedTaxi = lazy(() => import('../pages/Spoc/TaxiBooking/ActiveAssignTaxiDetails'));
const Spoc_UnassignedTaaxi = lazy(() => import('../pages/Spoc/TaxiBooking/ActiveUnassignedTaxiDetails'));
const Spoc_ArchivedTaxi = lazy(() => import('../pages/Spoc/TaxiBooking/ArchiveTaxiDetails'));
const Spoc_CancelTaxi = lazy(() => import('../pages/Spoc/TaxiBooking/CancelTaxiDetails'));
const Spoc_adminApproverTaxi = lazy(() => import('../pages/Spoc/TaxiBooking/PendingAdminTaxiDetails'));
const Spoc_SpocApproverTaxi = lazy(() => import('../pages/Spoc/TaxiBooking/PendingSpocTaxiDetails'));
const Spoc_UndercorrelationTaxi = lazy(() => import('../pages/Spoc/TaxiBooking/UnderCorreationTaxiDetails'));
const Spoc_ClearedForBillingTaxi = lazy(() => import('../pages/Spoc/TaxiBooking/ClearedForBillingTaxiDetails'));
const Spoc_UnpaidTaxi = lazy(() => import('../pages/Spoc/TaxiBooking/UnpaidTaxiDetails'));
const Spoc_PaidTaxi = lazy(() => import('../pages/Spoc/TaxiBooking/PaidTaxiDetails'));
const AddTaxiBooking = lazy(()=> import('../pages/Spoc/TaxiBooking/AddTaxiBooking'));

const Spoc_Bus = lazy(() => import('../pages/Spoc/BusBooking/Bus'));
const Spoc_AssignedBus = lazy(() => import('../pages/Spoc/BusBooking/ActiveAssignedBusDetails'));
const Spoc_UnassignedBus = lazy(() => import('../pages/Spoc/BusBooking/ActiveUnassignBusDetails'));
const Spoc_ArchivedBus = lazy(() => import('../pages/Spoc/BusBooking/ArchiveBusDetails'));
const Spoc_CancelBus = lazy(() => import('../pages/Spoc/BusBooking/CancelBusDetails'));
const Spoc_adminApproverBus = lazy(() => import('../pages/Spoc/BusBooking/PendingAdminBusDetails'));
const Spoc_SpocApproverBus = lazy(() => import('../pages/Spoc/BusBooking/PendingSpocBusDetails'));
const Spoc_UndercorrelationBus = lazy(() => import('../pages/Spoc/BusBooking/UnderCorreationBusDetails'));
const Spoc_ClearedForBillingBus = lazy(() => import('../pages/Spoc/BusBooking/ClearedForBiilingBusDetails'));
const Spoc_UnpaidBus = lazy(() => import('../pages/Spoc/BusBooking/UnpaidBusDetails'));
const Spoc_PaidBus = lazy(() => import('../pages/Spoc/BusBooking/PaidBusDetails'));
const AddBusBooking = lazy(()=> import('../pages/Spoc/BusBooking/AddBusBooking'));

const Spoc_Hotel = lazy(() => import('../pages/Spoc/HotelBooking/Hotel'));
const Spoc_AssignedHotel = lazy(() => import('../pages/Spoc/HotelBooking/ActiveAssignedHotelDetails'));
const Spoc_UnassignedHotel = lazy(() => import('../pages/Spoc/HotelBooking/ActiveUnassignrdHotelDetails'));
const Spoc_ArchivedHotel = lazy(() => import('../pages/Spoc/HotelBooking/ArchiveHotelDetails'));
const Spoc_CancelHotel = lazy(() => import('../pages/Spoc/HotelBooking/CancelHotelDetails'));
const Spoc_adminApproverHotel = lazy(() => import('../pages/Spoc/HotelBooking/PendingAdminHotelDetails'));
const Spoc_SpocApproverHotel = lazy(() => import('../pages/Spoc/HotelBooking/PendingSpocHotelDetails'));
const Spoc_UndercorrelationHotel = lazy(() => import('../pages/Spoc/HotelBooking/UnderCorreationHotelDetaails'));
const Spoc_ClearedForBillingHotel = lazy(() => import('../pages/Spoc/HotelBooking/ClearedForBillingHotelDetails'));
const Spoc_UnpaidHotel = lazy(() => import('../pages/Spoc/HotelBooking/UnpaidHotelDetails'));
const Spoc_PaidHotel = lazy(() => import('../pages/Spoc/HotelBooking/PaidHotelDetails'));
const AddHotelBooking = lazy(()=> import('../pages/Spoc/HotelBooking/AddHotelBooking'));

const Spoc_Train = lazy(() => import('../pages/Spoc/TrainBooking/Train'));
const Spoc_AssignedTrain = lazy(() => import('../pages/Spoc/TrainBooking/ActiveAssigneTrainDetails'));
const Spoc_UnassignedTrain = lazy(() => import('../pages/Spoc/TrainBooking/ActiveUnassignedTrainDetails'));
const Spoc_ArchivedTrain = lazy(() => import('../pages/Spoc/TrainBooking/ArchiveTrainDetails'));
const Spoc_CancelTrain = lazy(() => import('../pages/Spoc/TrainBooking/CancelTrainDetails'));
const Spoc_adminApproverTrain = lazy(() => import('../pages/Spoc/TrainBooking/PendingAdminTrainDetails'));
const Spoc_SpocApproverTrain = lazy(() => import('../pages/Spoc/TrainBooking/PendingSpocTrainDetails'));
const Spoc_UndercorrelationTrain = lazy(() => import('../pages/Spoc/TrainBooking/UnderCorreationTrainDetails'));
const Spoc_ClearedForBillingTrain = lazy(() => import('../pages/Spoc/TrainBooking/ClearedForBillingTrainDetails'));
const Spoc_UnpaidTrain = lazy(() => import('../pages/Spoc/TrainBooking/UnpaidTrainDetails'));
const Spoc_PaidTrain = lazy(() => import('../pages/Spoc/TrainBooking/PaidTrainDetails'));
const AddTrainBooking = lazy(()=>import('../pages/Spoc/TrainBooking/AddTrainBooking'));

const Spoc_Flight = lazy(() => import('../pages/Spoc/FlightBooking/Flight'));
const Spoc_AssignedFlight = lazy(() => import('../pages/Spoc/FlightBooking/ActiveAssignedFlightDetails'));
const Spoc_UnassignedFlight = lazy(() => import('../pages/Spoc/FlightBooking/ActiveUnassignedFlightDetails'));
const Spoc_ArchivedFlight = lazy(() => import('../pages/Spoc/FlightBooking/ArchivedFlightDetails'));
const Spoc_CancelFlight = lazy(() => import('../pages/Spoc/FlightBooking/CancelFlightDeatils'));
const Spoc_adminApproverFlight = lazy(() => import('../pages/Spoc/FlightBooking/PendingAdminFlightDetails'));
const Spoc_SpocApproverFlight = lazy(() => import('../pages/Spoc/FlightBooking/PendingSpocFlightDetails'));
const Spoc_UndercorrelationFlight = lazy(() => import('../pages/Spoc/FlightBooking/UnderCorreationFlightDetails'));
const Spoc_ClearedForBillingFlight = lazy(() => import('../pages/Spoc/FlightBooking/ClearedForBillingFlightDetails'));
const Spoc_UnpaidFlight = lazy(() => import('../pages/Spoc/FlightBooking/UnpaidFlightDetails'));
const Spoc_PaidFlight = lazy(() => import('../pages/Spoc/FlightBooking/PaidFlightDetails'));
const AddFlightBooking = lazy(()=> import('../pages/Spoc/FlightBooking/AddFlightBooking'));


//Approver1
const Dashborad_Approver1 = lazy(() => import('../pages/Approver1/Dashborad'));
const Approver1_Taxi = lazy(() => import('../pages/Approver1/TaxiBooking/Taxi'));
const Approver1_AssignedTaxi = lazy(() => import('../pages/Approver1/TaxiBooking/ActiveAssignedTaxiDetails'));
const Approver1_UnassignedTaaxi = lazy(() => import('../pages/Approver1/TaxiBooking/ActiveUnassignedTaxiDetails'));
const Approver1_ArchivedTaxi = lazy(() => import('../pages/Approver1/TaxiBooking/ArchiveTaxiDetails'));
const Approver1_CancelTaxi = lazy(() => import('../pages/Approver1/TaxiBooking/CancelTaxiDetails'));
const Approver1_adminApproverTaxi = lazy(() => import('../pages/Approver1/TaxiBooking/AdminApproveTaxiDetails'));
const Approver1_SpocApproverTaxi = lazy(() => import('../pages/Approver1/TaxiBooking/PendingSpocApproverTaxiDetails'));
const Approver1_UndercorrelationTaxi = lazy(() => import('../pages/Approver1/TaxiBooking/UnderCorreationTaxi'));
const Approver1_ClearedForBillingTaxi = lazy(() => import('../pages/Approver1/TaxiBooking/ClearedForBillingTaxiDetails'));
const Approver1_UnpaidTaxi = lazy(() => import('../pages/Approver1/TaxiBooking/UnpaidTaxi'));
const Approver1_PaidTaxi = lazy(() => import('../pages/Approver1/TaxiBooking/PaidTaxiDetails'));

const Approver1_Bus = lazy(() => import('../pages/Approver1/BusBooking/Bus'));
const Approver1_AssignedBus = lazy(() => import('../pages/Approver1/BusBooking/ActiveAssignBusDetails'));
const Approver1_UnassignedBus = lazy(() => import('../pages/Approver1/BusBooking/ActiveUnassignedBusDetails'));
const Approver1_ArchivedBus = lazy(() => import('../pages/Approver1/BusBooking/ArchivedBusDetails'));
const Approver1_CancelBus = lazy(() => import('../pages/Approver1/BusBooking/CancelBusDetails'));
const Approver1_adminApproverBus = lazy(() => import('../pages/Approver1/BusBooking/AdminApproverBusDetails'));
const Approver1_SpocApproverBus = lazy(() => import('../pages/Approver1/BusBooking/PendingSpocBusDetails'));
const Approver1_UndercorrelationBus = lazy(() => import('../pages/Approver1/BusBooking/UnderCorreationBusDetails'));
const Approver1_ClearedForBillingBus = lazy(() => import('../pages/Approver1/BusBooking/ClearedForrBillingBusDetails'));
const Approver1_UnpaidBus = lazy(() => import('../pages/Approver1/BusBooking/UnpaidBusDetails'));
const Approver1_PaidBus = lazy(() => import('../pages/Approver1/BusBooking/PaidBusDetails'));

const Approver1_Hotel = lazy(() => import('../pages/Approver1/HotelBooking/Hotel'));
const Approver1_AssignedHotel = lazy(() => import('../pages/Approver1/HotelBooking/ActiveAssignedHotelDetails'));
const Approver1_UnassignedHotel = lazy(() => import('../pages/Approver1/HotelBooking/ActiveUnassignrdHotelDetails'));
const Approver1_ArchivedHotel = lazy(() => import('../pages/Approver1/HotelBooking/ArchivedHotelDetails'));
const Approver1_CancelHotel = lazy(() => import('../pages/Approver1/HotelBooking/CancelHotelDetails'));
const Approver1_adminApproverHotel = lazy(() => import('../pages/Approver1/HotelBooking/AdminApprovalHotelDetails'));
const Approver1_SpocApproverHotel = lazy(() => import('../pages/Approver1/HotelBooking/PendingSpocHotelDetails'));
const Approver1_UndercorrelationHotel = lazy(() => import('../pages/Approver1/HotelBooking/UnderCorreationHotelDetails'));
const Approver1_ClearedForBillingHotel = lazy(() => import('../pages/Approver1/HotelBooking/ClearedForBillingHotelDetails'));
const Approver1_UnpaidHotel = lazy(() => import('../pages/Approver1/HotelBooking/UnpaidHotelDetails'));
const Approver1_PaidHotel = lazy(() => import('../pages/Approver1/HotelBooking/PaidHotelDetails'));

const Approver1_Train = lazy(() => import('../pages/Approver1/TrainBooking/Train'));
const Approver1_AssignedTrain = lazy(() => import('../pages/Approver1/TrainBooking/ActiveAssignedTrainDetails'));
const Approver1_UnassignedTrain = lazy(() => import('../pages/Approver1/TrainBooking/ActiveUnassignedTrainDetails'));
const Approver1_ArchivedTrain = lazy(() => import('../pages/Approver1/TrainBooking/ArchivedTrainDetails'));
const Approver1_CancelTrain = lazy(() => import('../pages/Approver1/TrainBooking/CancelTrainDetails'));
const Approver1_adminApproverTrain = lazy(() => import('../pages/Approver1/TrainBooking/AdminApproverTrainDetails'));
const Approver1_SpocApproverTrain = lazy(() => import('../pages/Approver1/TrainBooking/PendingSpocTrainDetails'));
const Approver1_UndercorrelationTrain = lazy(() => import('../pages/Approver1/TrainBooking/UnderCorreationTrainDetails'));
const Approver1_ClearedForBillingTrain = lazy(() => import('../pages/Approver1/TrainBooking/ClearedForBillingTrain'));
const Approver1_UnpaidTrain = lazy(() => import('../pages/Approver1/TrainBooking/UnpaidTrainDetails'));
const Approver1_PaidTrain = lazy(() => import('../pages/Approver1/TrainBooking/PaidTrainDetaails'));

const Approver1_Flight = lazy(() => import('../pages/Approver1/FlightBooking/Flight'));
const Approver1_AssignedFlight = lazy(() => import('../pages/Approver1/FlightBooking/ActiveAssignedFlightDetails'));
const Approver1_UnassignedFlight = lazy(() => import('../pages/Approver1/FlightBooking/ActiveUnassignedFlightDetails'));
const Approver1_ArchivedFlight = lazy(() => import('../pages/Approver1/FlightBooking/ArchivedFlightDetails'));
const Approver1_CancelFlight = lazy(() => import('../pages/Approver1/FlightBooking/CancelFlightDetails'));
const Approver1_adminApproverFlight = lazy(() => import('../pages/Approver1/FlightBooking/AdminApprovedFlightDetails'));
const Approver1_SpocApproverFlight = lazy(() => import('../pages/Approver1/FlightBooking/PendingSpocApproverFlightDetails'));
const Approver1_UndercorrelationFlight = lazy(() => import('../pages/Approver1/FlightBooking/UndercorreationFlightDetails'));
const Approver1_ClearedForBillingFlight = lazy(() => import('../pages/Approver1/FlightBooking/ClearedForBillingFlightDetails'));
const Approver1_UnpaidFlight = lazy(() => import('../pages/Approver1/FlightBooking/UnpaidFlightDetails'));
const Approver1_PaidFlight = lazy(() => import('../pages/Approver1/FlightBooking/PaidFlightDetails'));

//EMPLOYEE
 
const EmployeeDashboard = lazy (() => import('../pages/Employee/EmployeeDashboard'));
const Employee_Taxi = lazy (() => import('../pages/Employee/TaxiBooking/Taxi'));
const Employee_CurrentTaxi = lazy (() => import('../pages/Employee/TaxiBooking/CurrentTaxiDetail'));
const Employee_UpcomingtTaxi = lazy (() => import('../pages/Employee/TaxiBooking/UpcomingTaxiDetail'));
const Employee_ArchivedTaxi = lazy (() => import('../pages/Employee/TaxiBooking/ArchivedTaxiDetail'));
const Employee_CancelledTaxi = lazy (() => import('../pages/Employee/TaxiBooking/CancelledTaxiDetail'));
const Employee_AddTaxiBooking = lazy (() => import('../pages/Employee/TaxiBooking/AddTaxiBooking'));

const Employee_Bus = lazy (() => import('../pages/Employee/BusBooking/Bus'));
const Employee_CurrentBus = lazy (() => import('../pages/Employee/BusBooking/CurrentBusBooking'));
const Employee_UpcomingtBus = lazy (() => import('../pages/Employee/BusBooking/UpcomingBusBooking'));
const Employee_ArchivedBus = lazy (() => import('../pages/Employee/BusBooking/ArchivedBusBooking'));
const Employee_CancelledBus = lazy (() => import('../pages/Employee/BusBooking/CancelledBusBooking'));
const Employee_AddBusBooking = lazy (() => import('../pages/Employee/BusBooking/AddBusBooking'));

const Employee_Train = lazy (() => import('../pages/Employee/TrainBooking/Train'));
const Employee_CurrentTrain = lazy (() => import('../pages/Employee/TrainBooking/CurrentTrainDetail'));
const Employee_UpcomingtTrain = lazy (() => import('../pages/Employee/TrainBooking/UpcomingTrainDetail'));
const Employee_ArchivedTrain = lazy (() => import('../pages/Employee/TrainBooking/ArchivedTrainDetail'));
const Employee_CancelledTrain = lazy (() => import('../pages/Employee/TrainBooking/CancelledTrainDetail'));
const Employee_AddTrainBooking = lazy (() => import('../pages/Employee/TrainBooking/AddTrainBooking'));

const Employee_Hotel = lazy (() => import('../pages/Employee/HotelBooking/Hotel'));
const Employee_CurrentHotel = lazy (() => import('../pages/Employee/HotelBooking/CurrentHotelDetail'));
const Employee_UpcomingtHotel = lazy (() => import('../pages/Employee/HotelBooking/UpcomingHotelDetail'));
const Employee_ArchivedHotel = lazy (() => import('../pages/Employee/HotelBooking/ArchivedHotelDetail'));
const Employee_CancelledHotel = lazy (() => import('../pages/Employee/HotelBooking/CancelledHotelDetail'));
const Employee_AddHotelBooking = lazy (() => import('../pages/Employee/HotelBooking/AddHotelBooking'));

const Employee_Flight = lazy (() => import('../pages/Employee/FlightBooking/Flight'));
const Employee_CurrentFlight = lazy (() => import('../pages/Employee/FlightBooking/CurrentFlightBooking'));
const Employee_UpcomingtFlight = lazy (() => import('../pages/Employee/FlightBooking/UpcomingFlightBooking'));
const Employee_ArchivedFlight = lazy (() => import('../pages/Employee/FlightBooking/ArchivedFlightBooking'));
const Employee_CancelledFlight = lazy (() => import('../pages/Employee/FlightBooking/CancelledFlightBooking'));
const Employee_AddFlightBooking = lazy (() => import('../pages/Employee/FlightBooking/AddFlightBooking'));

//Approver 2
const Dashborad_Approver2 = lazy(() => import('../pages/Approver2/Dashbord'));
const Approver2_Taxi = lazy(() => import('../pages/Approver2/TaxiBooking/Taxi'));
const Approver2_AssignedTaxi = lazy(() => import('../pages/Approver2/TaxiBooking/ActiveAssignedTaxiDetail'));
const Approver2_UnassignedTaaxi = lazy(() => import('../pages/Approver2/TaxiBooking/ActiveUnassignedTaxiDetail'));
const Approver2_ArchivedTaxi = lazy(() => import('../pages/Approver2/TaxiBooking/ArchivedTaxiDetail'));
const Approver2_CancelTaxi = lazy(() => import('../pages/Approver2/TaxiBooking/CancelledTaxiDetail'));
const Approver2_adminApproverTaxi = lazy(() => import('../pages/Approver2/TaxiBooking/PendingAdminApprovalTaxiDetail'));
const Approver2_SpocApproverTaxi = lazy(() => import('../pages/Approver2/TaxiBooking/PendingSpocApprovalTaxiDetail'));
const Approver2_UndercorrelationTaxi = lazy(() => import('../pages/Approver2/TaxiBooking/UnderCorreactionTaxiDetail'));
const Approver2_ClearedForBillingTaxi = lazy(() => import('../pages/Approver2/TaxiBooking/ClearedForBillingTaxiDetail'));
const Approver2_UnpaidTaxi = lazy(() => import('../pages/Approver2/TaxiBooking/UnpaidTaxiDetail'));
const Approver2_PaidTaxi = lazy(() => import('../pages/Approver2/TaxiBooking/PaidTaxiDetail'));

const Approver2_Bus = lazy(() => import('../pages/Approver2/BusBookings/Bus'));
const Approver2_AssignedBus = lazy(() => import('../pages/Approver2/BusBookings/ActiveAssignedBusDetail'));
const Approver2_UnassignedBus = lazy(() => import('../pages/Approver2/BusBookings/ActiveUnassignedBusDetail'));
const Approver2_ArchivedBus = lazy(() => import('../pages/Approver2/BusBookings/ArchivedBusDetail'));
const Approver2_CancelBus = lazy(() => import('../pages/Approver2/BusBookings/CancelledBusDetail'));
const Approver2_adminApproverBus = lazy(() => import('../pages/Approver2/BusBookings/PendingAdminApprovalBusDetail'));
const Approver2_SpocApproverBus = lazy(() => import('../pages/Approver2/BusBookings/PendingSpocApprovalBusDetail'));
const Approver2_UndercorrelationBus = lazy(() => import('../pages/Approver2/BusBookings/UnderCorreactionBusDetail'));
const Approver2_ClearedForBillingBus = lazy(() => import('../pages/Approver2/BusBookings/ClearForBillingBusDetail'));
const Approver2_UnpaidBus = lazy(() => import('../pages/Approver2/BusBookings/UnpaidBusDetail'));
const Approver2_PaidBus = lazy(() => import('../pages/Approver2/BusBookings/PaidBusDetail'));

const Approver2_Hotel = lazy(() => import('../pages/Approver2/HotelBooking/Hotel'));
const Approver2_AssignedHotel = lazy(() => import('../pages/Approver2/HotelBooking/ActiveAssignedHotelDetail'));
const Approver2_UnassignedHotel = lazy(() => import('../pages/Approver2/HotelBooking/ActiveUnassignedHotelDetail'));
const Approver2_ArchivedHotel = lazy(() => import('../pages/Approver2/HotelBooking/ArchivedHotelDetail'));
const Approver2_CancelHotel = lazy(() => import('../pages/Approver2/HotelBooking/CancelledHotelDetail'));
const Approver2_adminApproverHotel = lazy(() => import('../pages/Approver2/HotelBooking/PendingAdminApprovalHotelDetail'));
const Approver2_SpocApproverHotel = lazy(() => import('../pages/Approver2/HotelBooking/PendingSpocApprovalHotelDetail'));
const Approver2_UndercorrelationHotel = lazy(() => import('../pages/Approver2/HotelBooking/UnderCorreactionHotelDetail'));
const Approver2_ClearedForBillingHotel = lazy(() => import('../pages/Approver2/HotelBooking/ClearForBillingHotelDetail'));
const Approver2_UnpaidHotel = lazy(() => import('../pages/Approver2/HotelBooking/UnpaidHotelDetail'));
const Approver2_PaidHotel = lazy(() => import('../pages/Approver2/HotelBooking/PaidHotelDetail'));

const Approver2_Train = lazy(() => import('../pages/Approver2/TrainBooking/Train'));
const Approver2_AssignedTrain = lazy(() => import('../pages/Approver2/TrainBooking/ActiveAssignedTrainDetail'));
const Approver2_UnassignedTrain = lazy(() => import('../pages/Approver2/TrainBooking/ActiveUnassignedTrainDetail'));
const Approver2_ArchivedTrain = lazy(() => import('../pages/Approver2/TrainBooking/ArchivedTrainDetail'));
const Approver2_CancelTrain = lazy(() => import('../pages/Approver2/TrainBooking/CancelledTrainDetail'));
const Approver2_adminApproverTrain = lazy(() => import('../pages/Approver2/TrainBooking/PendingAdminApprovalTrainDetail'));
const Approver2_SpocApproverTrain = lazy(() => import('../pages/Approver2/TrainBooking/PendingSpocApprovalTrainDetail'));
const Approver2_UndercorrelationTrain = lazy(() => import('../pages/Approver2/TrainBooking/UnderCorreactinTrainDetail'));
const Approver2_ClearedForBillingTrain = lazy(() => import('../pages/Approver2/TrainBooking/ClearForBillingTrainDetail'));
const Approver2_UnpaidTrain = lazy(() => import('../pages/Approver2/TrainBooking/UnpaidTrainDetail'));
const Approver2_PaidTrain = lazy(() => import('../pages/Approver2/TrainBooking/PaidTrainDetail'));

const Approver2_Flight = lazy(() => import('../pages/Approver2/FlightBooking/Flight'));
const Approver2_AssignedFlight = lazy(() => import('../pages/Approver2/FlightBooking/ActiveAssignedFlightDetail'));
const Approver2_UnassignedFlight = lazy(() => import('../pages/Approver2/FlightBooking/ActiveUnassignedFlightDetail'));
const Approver2_ArchivedFlight = lazy(() => import('../pages/Approver2/FlightBooking/ArchivedFlightDetail'));
const Approver2_CancelFlight = lazy(() => import('../pages/Approver2/FlightBooking/CancelledFlightDetail'));
const Approver2_adminApproverFlight = lazy(() => import('../pages/Approver2/FlightBooking/PendingAdminApprovalFlightDetail'));
const Approver2_SpocApproverFlight = lazy(() => import('../pages/Approver2/FlightBooking/PendingSpocApprovalFlightDetail'));
const Approver2_UndercorrelationFlight = lazy(() => import('../pages/Approver2/FlightBooking/UnderCorreactionFlightDetail'));
const Approver2_ClearedForBillingFlight = lazy(() => import('../pages/Approver2/FlightBooking/ClearForBillingFlightDetail'));
const Approver2_UnpaidFlight = lazy(() => import('../pages/Approver2/FlightBooking/UnpaidFlightDetail'));
const Approver2_PaidFlight = lazy(() => import('../pages/Approver2/FlightBooking/PaidFightDetail'));

const Analytics = lazy(() => import('../pages/Analytics'));
const Finance = lazy(() => import('../pages/Finance'));
const Crypto = lazy(() => import('../pages/Crypto'));
const Todolist = lazy(() => import('../pages/Apps/Todolist'));
const Mailbox = lazy(() => import('../pages/Apps/Mailbox'));
const Notes = lazy(() => import('../pages/Apps/Notes'));
const Contacts = lazy(() => import('../pages/Apps/Contacts'));
const Chat = lazy(() => import('../pages/Apps/Chat'));
const Scrumboard = lazy(() => import('../pages/Apps/Scrumboard'));
const Calendar = lazy(() => import('../pages/Apps/Calendar'));
const List = lazy(() => import('../pages/Apps/Invoice/List'));
const Preview = lazy(() => import('../pages/Apps/Invoice/Preview'));
const Add = lazy(() => import('../pages/Apps/Invoice/Add'));
const Edit = lazy(() => import('../pages/Apps/Invoice/Edit'));
const Tabs = lazy(() => import('../pages/Components/Tabs'));
const Accordians = lazy(() => import('../pages/Components/Accordians'));
const Modals = lazy(() => import('../pages/Components/Modals'));
const Cards = lazy(() => import('../pages/Components/Cards'));
const Carousel = lazy(() => import('../pages/Components/Carousel'));
const Countdown = lazy(() => import('../pages/Components/Countdown'));
const Counter = lazy(() => import('../pages/Components/Counter'));
const SweetAlert = lazy(() => import('../pages/Components/SweetAlert'));
const Timeline = lazy(() => import('../pages/Components/Timeline'));
const Notification = lazy(() => import('../pages/Components/Notification'));
const MediaObject = lazy(() => import('../pages/Components/MediaObject'));
const ListGroup = lazy(() => import('../pages/Components/ListGroup'));
const PricingTable = lazy(() => import('../pages/Components/PricingTable'));
const LightBox = lazy(() => import('../pages/Components/LightBox'));
const Alerts = lazy(() => import('../pages/Elements/Alerts'));
const Avatar = lazy(() => import('../pages/Elements/Avatar'));
const Badges = lazy(() => import('../pages/Elements/Badges'));
const Breadcrumbs = lazy(() => import('../pages/Elements/Breadcrumbs'));
const Buttons = lazy(() => import('../pages/Elements/Buttons'));
const Buttongroups = lazy(() => import('../pages/Elements/Buttongroups'));
const Colorlibrary = lazy(() => import('../pages/Elements/Colorlibrary'));
const DropdownPage = lazy(() => import('../pages/Elements/DropdownPage'));
const Infobox = lazy(() => import('../pages/Elements/Infobox'));
const Jumbotron = lazy(() => import('../pages/Elements/Jumbotron'));
const Loader = lazy(() => import('../pages/Elements/Loader'));
const Pagination = lazy(() => import('../pages/Elements/Pagination'));
const Popovers = lazy(() => import('../pages/Elements/Popovers'));
const Progressbar = lazy(() => import('../pages/Elements/Progressbar'));
const Search = lazy(() => import('../pages/Elements/Search'));
const Tooltip = lazy(() => import('../pages/Elements/Tooltip'));
const Treeview = lazy(() => import('../pages/Elements/Treeview'));
const Typography = lazy(() => import('../pages/Elements/Typography'));
const Widgets = lazy(() => import('../pages/Widgets'));
const FontIcons = lazy(() => import('../pages/FontIcons'));
const DragAndDrop = lazy(() => import('../pages/DragAndDrop'));
const Tables = lazy(() => import('../pages/Tables'));
const Basic = lazy(() => import('../pages/DataTables/Basic'));
const Advanced = lazy(() => import('../pages/DataTables/Advanced'));
const Skin = lazy(() => import('../pages/DataTables/Skin'));
const OrderSorting = lazy(() => import('../pages/DataTables/OrderSorting'));
const MultiColumn = lazy(() => import('../pages/DataTables/MultiColumn'));
const MultipleTables = lazy(() => import('../pages/DataTables/MultipleTables'));
const AltPagination = lazy(() => import('../pages/DataTables/AltPagination'));
const Checkbox = lazy(() => import('../pages/DataTables/Checkbox'));
const RangeSearch = lazy(() => import('../pages/DataTables/RangeSearch'));
const Export = lazy(() => import('../pages/DataTables/Export'));
const ColumnChooser = lazy(() => import('../pages/DataTables/ColumnChooser'));
const Profile = lazy(() => import('../pages/Users/Profile'));
const AccountSetting = lazy(() => import('../pages/Users/AccountSetting'));
const KnowledgeBase = lazy(() => import('../pages/Pages/KnowledgeBase'));
const ContactUsBoxed = lazy(() => import('../pages/Pages/ContactUsBoxed'));
const ContactUsCover = lazy(() => import('../pages/Pages/ContactUsCover'));
const Faq = lazy(() => import('../pages/Pages/Faq'));
const ComingSoonBoxed = lazy(() => import('../pages/Pages/ComingSoonBoxed'));
const ComingSoonCover = lazy(() => import('../pages/Pages/ComingSoonCover'));
const ERROR404 = lazy(() => import('../pages/Pages/Error404'));
const ERROR500 = lazy(() => import('../pages/Pages/Error500'));
const ERROR503 = lazy(() => import('../pages/Pages/Error503'));
const Maintenence = lazy(() => import('../pages/Pages/Maintenence'));
const LoginBoxed = lazy(() => import('../pages/Authentication/LoginBoxed'));
const RegisterBoxed = lazy(() => import('../pages/Authentication/RegisterBoxed'));
const UnlockBoxed = lazy(() => import('../pages/Authentication/UnlockBox'));
const RecoverIdBoxed = lazy(() => import('../pages/Authentication/RecoverIdBox'));
const LoginCover = lazy(() => import('../pages/Authentication/LoginCover'));
const RegisterCover = lazy(() => import('../pages/Authentication/RegisterCover'));
const RecoverIdCover = lazy(() => import('../pages/Authentication/RecoverIdCover'));
const UnlockCover = lazy(() => import('../pages/Authentication/UnlockCover'));
const About = lazy(() => import('../pages/About'));
const Error = lazy(() => import('../components/Error'));
const Charts = lazy(() => import('../pages/Charts'));
const FormBasic = lazy(() => import('../pages/Forms/Basic'));
const FormInputGroup = lazy(() => import('../pages/Forms/InputGroup'));
const FormLayouts = lazy(() => import('../pages/Forms/Layouts'));
const Validation = lazy(() => import('../pages/Forms/Validation'));
const InputMask = lazy(() => import('../pages/Forms/InputMask'));
const Select2 = lazy(() => import('../pages/Forms/Select2'));
const Touchspin = lazy(() => import('../pages/Forms/TouchSpin'));
const CheckBoxRadio = lazy(() => import('../pages/Forms/CheckboxRadio'));
const Switches = lazy(() => import('../pages/Forms/Switches'));
const Wizards = lazy(() => import('../pages/Forms/Wizards'));
const FileUploadPreview = lazy(() => import('../pages/Forms/FileUploadPreview'));
const QuillEditor = lazy(() => import('../pages/Forms/QuillEditor'));
const MarkDownEditor = lazy(() => import('../pages/Forms/MarkDownEditor'));
const DateRangePicker = lazy(() => import('../pages/Forms/DateRangePicker'));
const Clipboard = lazy(() => import('../pages/Forms/Clipboard'));

const routes = [
    // dashboard
    {
        path: '/',
        element: <Index />,
        layout: 'blank',
    },
    //spoc
    {
        path: '/Spoc/Dashboard',
        element: <Dashborad_spoc />,
    },
     //Taxi
     {
        path: '/Spoc/Taxi',
        element: <Spoc_Taxi />,
    },
    {
        path: '/Spoc/Taxi/ActiveAssigned/view/:id',
        element: <Spoc_AssignedTaxi />,
    },
    {
        path: '/Spoc/Taxi/ActiveUnAssigned/view/:id',
        element: <Spoc_UnassignedTaaxi />,
    },
    {
        path: '/Spoc/Taxi/Archived/view/:id',
        element: <Spoc_ArchivedTaxi />,
    },
    {
        path: '/Spoc/Taxi/Cancelled/view/:id',
        element: <Spoc_CancelTaxi />,
    },
    {
        path: '/Spoc/Taxi/Pending_Admin/view/:id',
        element: <Spoc_adminApproverTaxi />,
    },
    {
        path: '/Spoc/Taxi/Pending_spoc/view/:id',
        element: <Spoc_SpocApproverTaxi />,
    },
    {
        path: '/Spoc/Taxi/Undercorrelation/view/:id',
        element: <Spoc_UndercorrelationTaxi />,
    },
    {
        path: '/Spoc/Taxi/ClearedForBilling/view/:id',
        element: <Spoc_ClearedForBillingTaxi />,
    },
    {
        path: '/Spoc/Taxi/Unpaid/view/:id',
        element: <Spoc_UnpaidTaxi />,
    },
    {
        path: '/Spoc/Taxi/Paid/view/:id',
        element: <Spoc_PaidTaxi />,
    },
    {
        path: '/Spoc/Taxi/AddBooking',
        element: <AddTaxiBooking />,
    },


    //Bus
    {
        path: '/Spoc/Bus',
        element: <Spoc_Bus />,
    },
    {
        path: '/Spoc/Bus/ActiveAssigned/view/:id',
        element: <Spoc_AssignedBus />,
    },
    {
        path: '/Spoc/Bus/ActiveUnAssigned/view/:id',
        element: <Spoc_UnassignedBus />,
    },
    {
        path: '/Spoc/Bus/Archived/view/:id',
        element: <Spoc_ArchivedBus />,
    },
    {
        path: '/Spoc/Bus/Cancelled/view/:id',
        element: <Spoc_CancelBus />,
    },
    {
        path: '/Spoc/Bus/Pending_Admin/view/:id',
        element: <Spoc_adminApproverBus />,
    },
    {
        path: '/Spoc/Bus/Pending_spoc/view/:id',
        element: <Spoc_SpocApproverBus />,
    },
    {
        path: '/Spoc/Bus/Undercorrelation/view/:id',
        element: <Spoc_UndercorrelationBus />,
    },
    {
        path: '/Spoc/Bus/ClearedForBilling/view/:id',
        element: <Spoc_ClearedForBillingBus />,
    },
    {
        path: '/Spoc/Bus/Unpaid/view/:id',
        element: <Spoc_UnpaidBus />,
    },
    {
        path: '/Spoc/Bus/Paid/view/:id',
        element: <Spoc_PaidBus />,
    },
    {
        path: '/Spoc/Bus/Add_Booking',
        element: <AddBusBooking />,
    },

    //Hotel
    {
        path: '/Spoc/Hotel',
        element: <Spoc_Hotel />,
    },
    {
        path: '/Spoc/Hotel/ActiveAssigned/view/:id',
        element: <Spoc_AssignedHotel />,
    },
    {
        path: '/Spoc/Hotel/ActiveUnAssigned/view/:id',
        element: <Spoc_UnassignedHotel />,
    },
    {
        path: '/Spoc/Hotel/Archived/view/:id',
        element: <Spoc_ArchivedHotel />,
    },
    {
        path: '/Spoc/Hotel/Cancelled/view/:id',
        element: <Spoc_CancelHotel />,
    },
    {
        path: '/Spoc/Hotel/Pending_Admin/view/:id',
        element: <Spoc_adminApproverHotel />,
    },
    {
        path: '/Spoc/Hotel/Pending_spoc/view/:id',
        element: <Spoc_SpocApproverHotel />,
    },
    {
        path: '/Spoc/Hotel/Undercorrelation/view/:id',
        element: <Spoc_UndercorrelationHotel />,
    },
    {
        path: '/Spoc/Hotel/ClearedForBilling/view/:id',
        element: <Spoc_ClearedForBillingHotel />,
    },
    {
        path: '/Spoc/Hotel/Unpaid/view/:id',
        element: <Spoc_UnpaidHotel />,
    },
    {
        path: '/Spoc/Hotel/Paid/view/:id',
        element: <Spoc_PaidHotel />,
    },
    {
        path: '/Spoc/Hotel/AddBooking',
        element: <AddHotelBooking />,
    },
    //Train
    {
        path: '/Spoc/Train',
        element: <Spoc_Train />,
    },
    {
        path: '/Spoc/Train/ActiveAssigned/view/:id',
        element: <Spoc_AssignedTrain />,
    },
    {
        path: '/Spoc/Train/ActiveUnAssigned/view/:id',
        element: <Spoc_UnassignedTrain />,
    },
    {
        path: '/Spoc/Train/Archived/view/:id',
        element: <Spoc_ArchivedTrain />,
    },
    {
        path: '/Spoc/Train/Cancelled/view/:id',
        element: <Spoc_CancelTrain />,
    },
    {
        path: '/Spoc/Train/Pending_Admin/view/:id',
        element: <Spoc_adminApproverTrain />,
    },
    {
        path: '/Spoc/Train/Pending_spoc/view/:id',
        element: <Spoc_SpocApproverTrain />,
    },
    {
        path: '/Spoc/Train/Undercorrelation/view/:id',
        element: <Spoc_UndercorrelationTrain />,
    },
    {
        path: '/Spoc/Train/ClearedForBilling/view/:id',
        element: <Spoc_ClearedForBillingTrain />,
    },
    {
        path: '/Spoc/Train/Unpaid/view/:id',
        element: <Spoc_UnpaidTrain />,
    },
    {
        path: '/Spoc/Train/Paid/view/:id',
        element: <Spoc_PaidTrain />,
    },
    {
        path: '/Spoc/Train/AddBooking',
        element: <AddTrainBooking/>,
    },

    //Flight
    {
        path: '/Spoc/Flight',
        element: <Spoc_Flight />,
    },
    {
        path: '/Spoc/Flight/ActiveAssigned/view/:id',
        element: <Spoc_AssignedFlight />,
    },
    {
        path: '/Spoc/Flight/ActiveUnAssigned/view/:id',
        element: <Spoc_UnassignedFlight />,
    },
    {
        path: '/Spoc/Flight/Archived/view/:id',
        element: <Spoc_ArchivedFlight />,
    },
    {
        path: '/Spoc/Flight/Cancelled/view/:id',
        element: <Spoc_CancelFlight />,
    },
    {
        path: '/Spoc/Flight/Pending_Admin/view/:id',
        element: <Spoc_adminApproverFlight />,
    },
    {
        path: '/Spoc/Flight/Pending_spoc/view/:id',
        element: <Spoc_SpocApproverFlight />,
    },
    {
        path: '/Spoc/Flight/Undercorrelation/view/:id',
        element: <Spoc_UndercorrelationFlight />,
    },
    {
        path: '/Spoc/Flight/ClearedForBilling/view/:id',
        element: <Spoc_ClearedForBillingFlight />,
    },
    {
        path: '/Spoc/Flight/Unpaid/view/:id',
        element: <Spoc_UnpaidFlight />,
    },
    {
        path: '/Spoc/Flight/Paid/view/:id',
        element: <Spoc_PaidFlight />,
    },
    {
        path: '/Spoc/Flight/AddBooking',
        element: <AddFlightBooking />,
    },


    //Approver1
    {
        path: '/Approver1/Dashboard',
        element: <Dashborad_Approver1 />,
    },
    //ADMIN
    {
        path:'/Admin/Dashboard',
        element:<Admindashboard/>
    },
    //EMPLOYEE
    {
        path:'/Employee/Dashboard',
        element:<EmployeeDashboard/>
    },
//ADMIN
    //Taxi
   
    {
        path:'/Admin/Taxi',
        element:<AdminTaxi/>
    },
    {
        path:'/Admin/Taxi/ActiveAssigned/view/:id',
        element:<AdminAssignedTaxi/>
    },
    {
        path:'/Admin/Taxi/view/:id',
        element:<AdminUnassignedTaxi/>
    },
    {
        path:'/Admin/Taxi/Archived/view/:id',
        element:<AdminArchivedTaxi/>
    },
    {
        path:'/Admin/Taxi/Cancelled/view/:id',
        element:<AdminCancelledTaxi/>
    },
   
    {
        path:'/Admin/Taxi/PendingSpoc/view/:id',
        element:<AdminPendingSpocTaxi/>
    },
    {
        path:'/Admin/Taxi/PendingAdmin/view/:id',
        element:<AdminPendingAdminTaxi/>
    },
    {
        path:'/Admin/Taxi/ClearForBilling/view/:id',
        element:<AdminClearForBillingTaxi/>
    },
    {
        path:'/Admin/Taxi/UnderCorreaction/view/:id',
        element:<AdminUnderCorreactionTaxi/>
    },
    {
        path:'/Admin/Taxi/Unpaid/view/:id',
        element:<AdminUnpaidTaxi/>
    },
    {
        path:'/Admin/Taxi/Paid/view/:id',
        element:<AdminPaidTaxi/>
    },
    {
        path:'/Admin/Taxi/SearchTaxi',
        element:<AdminSearchTaxi/>
    },

    //BUS

    {
        path:'/Admin/Bus',
        element:<AdminBus/>
    },
    {
        path:'/Admin/Bus/ActiveAssigned/view/:id',
        element:<AdminAssignedBus/>
    },
    {
        path:'/Admin/Bus/view/:id',
        element:<AdminUnassignedBus/>
    },
    {
        path:'/Admin/Bus/Archived/view/:id',
        element:<AdminArchivedBus/>
    },
    {
        path:'/Admin/Bus/Cancelled/view/:id',
        element:<AdminCancelledBus/>
    },
   
    {
        path:'/Admin/Bus/PendingSpoc/view/:id',
        element:<AdminPendingSpocBus/>
    },
    {
        path:'/Admin/Bus/PendingAdmin/view/:id',
        element:<AdminPendingAdminBus/>
    },
    {
        path:'/Admin/Bus/ClearForBilling/view/:id',
        element:<AdminClearForBillingBus/>
    },
    {
        path:'/Admin/Bus/UnderCorreaction/view/:id',
        element:<AdminUnderCorreactionBus/>
    },
    {
        path:'/Admin/Bus/Unpaid/view/:id',
        element:<AdminUnPaidBus/>
    },
    {
        path:'/Admin/Bus/Paid/view/:id',
        element:<AdminPaidBus/>
    },
    {
        path:'/Admin/Bus/SearchBus',
        element:<AdminSearchBus/>
    },
    // {
    //     path:'/Admin/Bus/SearchBusDetails/view/:id',
    //     element:<AdminSerchBusDetails/>
    // },


    // Train
    {
        path:'/Admin/Train',
        element:<AdminTrain/>
    },
    {
        path:'/Admin/Train/ActiveAssigned/view/:id',
        element:<AdminAssignedTrain/>
    },
    {
        path:'/Admin/Train/view/:id',
        element:<AdminUnassignedTrain/>
    },
    {
        path:'/Admin/Train/Archived/view/:id',
        element:<AdminArchivedTrain/>
    },
    {
        path:'/Admin/Train/Cancelled/view/:id',
        element:<AdminCancelledTrain/>
    },
   
    {
        path:'/Admin/Train/PendingSpoc/view/:id',
        element:<AdminPendingSpocTrain/>
    },
    {
        path:'/Admin/Train/PendingAdmin/view/:id',
        element:<AdminPendingAdminTrain/>
    },
    {
        path:'/Admin/Train/ClearForBilling/view/:id',
        element:<AdminClearForBillingTrain/>
    },
    {
        path:'/Admin/Train/UnderCorreaction/view/:id',
        element:<AdminUnderCorreactionTrain/>
    },
    {
        path:'/Admin/Train/Unpaid/view/:id',
        element:<AdminUnpaidTrain/>
    },
    {
        path:'/Admin/Train/Paid/view/:id',
        element:<AdminPaidTrain/>
    },
    {
        path:'/Admin/Train/SearchTrain',
        element:<AdminSearchTrain/>
    },
    // {
    //     path:'/Admin/Train/SearchTrainDetails/view/:id',
    //     element:<AdminSearchTrainDetails/>
    // },
    //Hotel
    {
        path:'/Admin/Hotel',
        element:<AdminHotel/>
    },
    {
        path:'/Admin/Hotel/ActiveAssigned/view/:id',
        element:<AdminAssignedHotel/>
    },
    {
        path:'/Admin/Hotel/ActiveUnassigned/view/:id',
        element:<AdminUnassignedHotel/>
    },
    {
        path:'/Admin/hotel/Archived/view/:id',
        element:<AdminArchivedHotel/>
    },
    {
        path:'/Admin/Hotel/Cancelled/view/:id',
        element:<AdminCancelledHotel/>
    },
   
    {
        path:'/Admin/Hotel/PendingSpoc/view/:id',
        element:<AdminPendingSpocHotel/>
    },
    {
        path:'/Admin/Hotel/PendingAdmin/view/:id',
        element:<AdminPendingAdminHotel/>
    },
    {
        path:'/Admin/Hotel/ClearForBilling/view/:id',
        element:<AdminClearForBillingHotel/>
    },
    {
        path:'/Admin/Hotel/UnderCorreaction/view/:id',
        element:<AdminUnderCorreactionHotel/>
    },
    {
        path:'/Admin/Hotel/Unpaid/view/:id',
        element:<AdminUnPaidHotel/>
    },
    {
        path:'/Admin/Hotel/Paid/view/:id',
        element:<AdminPaidHotel/>
    },
    {
        path:'/Admin/Hotel/SearchHotel',
        element:<AdminSearchHotel/>
    },

    //Flight
    {
        path:'/Admin/Flight',
        element:<AdminFlight/>
    },
    {
        path:'/Admin/Flight/ActiveAssigned/view/:id',
        element:<AdminAssignedFlight/>
    },
    {
        path:'/Admin/Flight/ActiveUnassigned/view/:id',
        element:<AdminUnassignedFlight/>
    },
    {
        path:'/Admin/Flight/Archived/view/:id',
        element:<AdminArchivedFlight/>
    },
    {
        path:'/Admin/Flight/Cancelled/view/:id',
        element:<AdminCancelledFlight/>
    },
   
    {
        path:'/Admin/Flight/PendingSpoc/view/:id',
        element:<AdminPendingSpocFlight/>
    },
    {
        path:'/Admin/Flight/PendingAdmin/view/:id',
        element:<AdminPendingAdminFlight/>
    },
    {
        path:'/Admin/Flight/ClearForBilling/view/:id',
        element:<AdminClearForBillingFlight/>
    },
    {
        path:'/Admin/Flight/UnderCorreaction/view/:id',
        element:<AdminUnderCorreactionFlight/>
    },
    {
        path:'/Admin/Flight/Unpaid/view/:id',
        element:<AdminUnPaidFlight/>
    },
    {
        path:'/Admin/Flight/Paid/view/:id',
        element:<AdminPaidFlight/>
    },
    {
        path:'/Admin/Flight/SearchFlight',
        element:<AdminSearchFlight/>
    },
    {
        path:'/Admin/AssessmentCode',
        element:<AdminAssessmentCode/>
    },
    {
        path:'/Admin/Bills',
        element:<AdminBill/>
    },
    {
        path:'/Admin/Employee',
        element:<AdminEmployee/>
    },
    {
        path:'/Admin/Group',
        element:<AdminGroup/>
    },
    {
        path:'/Admin/Meal',
        element:<AdminMeal/>
    },
    {
        path:'/Admin/Rates',
        element:<AdminRates/>
    },
    {
        path:'/Admin/SubGroup',
        element:<AdminSubGroup/>
    },
    {
        path:'/Admin/TaxiEmployee',
        element:<AdminTaxiEmployee/>
    },
    {
        path:'/Admin/Spoc',
        element:<AdminSpoc/>
    },

    //Approver1
    //Taxi
    {
        path: '/Approver_1/Taxi',
        element: <Approver1_Taxi />,
    },
    {
        path: '/Approver_1/Taxi/ActiveAssigned/view/:id',
        element: <Approver1_AssignedTaxi />,
    },
    {
        path: '/Approver_1/Taxi/ActiveUnAssigned/view/:id',
        element: <Approver1_UnassignedTaaxi />,
    },
    {
        path: '/Approver_1/Taxi/Archived/view/:id',
        element: <Approver1_ArchivedTaxi />,
    },
    {
        path: '/Approver_1/Taxi/Cancelled/view/:id',
        element: <Approver1_CancelTaxi />,
    },
    {
        path: '/Approver_1/Taxi/Pending_Admin/view/:id',
        element: <Approver1_adminApproverTaxi />,
    },
    {
        path: '/Approver_1/Taxi/Pending_spoc/view/:id',
        element: <Approver1_SpocApproverTaxi />,
    },
    {
        path: '/Approver_1/Taxi/Undercorrelation/view/:id',
        element: <Approver1_UndercorrelationTaxi />,
    },
    {
        path: '/Approver_1/Taxi/ClearedForBilling/view/:id',
        element: <Approver1_ClearedForBillingTaxi />,
    },
    {
        path: '/Approver_1/Taxi/Unpaid/view/:id',
        element: <Approver1_UnpaidTaxi />,
    },
    {
        path: '/Approver_1/Taxi/Paid/view/:id',
        element: <Approver1_PaidTaxi />,
    },

    //Bus
    {
        path: '/Approver_1/Bus',
        element: <Approver1_Bus />,
    },
    {
        path: '/Approver_1/Bus/ActiveAssigned/view/:id',
        element: <Approver1_AssignedBus />,
    },
    {
        path: '/Approver_1/Bus/ActiveUnAssigned/view/:id',
        element: <Approver1_UnassignedBus />,
    },
    {
        path: '/Approver_1/Bus/Archived/view/:id',
        element: <Approver1_ArchivedBus />,
    },
    {
        path: '/Approver_1/Bus/Cancelled/view/:id',
        element: <Approver1_CancelBus />,
    },
    {
        path: '/Approver_1/Bus/Pending_Admin/view/:id',
        element: <Approver1_adminApproverBus />,
    },
    {
        path: '/Approver_1/Bus/Pending_spoc/view/:id',
        element: <Approver1_SpocApproverBus />,
    },
    {
        path: '/Approver_1/Bus/Undercorrelation/view/:id',
        element: <Approver1_UndercorrelationBus />,
    },
    {
        path: '/Approver_1/Bus/ClearedForBilling/view/:id',
        element: <Approver1_ClearedForBillingBus />,
    },
    {
        path: '/Approver_1/Bus/Unpaid/view/:id',
        element: <Approver1_UnpaidBus />,
    },
    {
        path: '/Approver_1/Bus/Paid/view/:id',
        element: <Approver1_PaidBus />,
    },

    //Hotel
    {
        path: '/Approver_1/Hotel',
        element: <Approver1_Hotel />,
    },
    {
        path: '/Approver_1/Hotel/ActiveAssigned/view/:id',
        element: <Approver1_AssignedHotel />,
    },
    {
        path: '/Approver_1/Hotel/ActiveUnAssigned/view/:id',
        element: <Approver1_UnassignedHotel />,
    },
    {
        path: '/Approver_1/Hotel/Archived/view/:id',
        element: <Approver1_ArchivedHotel />,
    },
    {
        path: '/Approver_1/Hotel/Cancelled/view/:id',
        element: <Approver1_CancelHotel />,
    },
    {
        path: '/Approver_1/Hotel/Pending_Admin/view/:id',
        element: <Approver1_adminApproverHotel />,
    },
    {
        path: '/Approver_1/Hotel/Pending_spoc/view/:id',
        element: <Approver1_SpocApproverHotel />,
    },
    {
        path: '/Approver_1/Hotel/Undercorrelation/view/:id',
        element: <Approver1_UndercorrelationHotel />,
    },
    {
        path: '/Approver_1/Hotel/ClearedForBilling/view/:id',
        element: <Approver1_ClearedForBillingHotel />,
    },
    {
        path: '/Approver_1/Hotel/Unpaid/view/:id',
        element: <Approver1_UnpaidHotel />,
    },
    {
        path: '/Approver_1/Hotel/Paid/view/:id',
        element: <Approver1_PaidHotel />,
    },
    //Train
    {
        path: '/Approver_1/Train',
        element: <Approver1_Train />,
    },
    {
        path: '/Approver_1/Train/ActiveAssigned/view/:id',
        element: <Approver1_AssignedTrain />,
    },
    {
        path: '/Approver_1/Train/ActiveUnAssigned/view/:id',
        element: <Approver1_UnassignedTrain />,
    },
    {
        path: '/Approver_1/Train/Archived/view/:id',
        element: <Approver1_ArchivedTrain />,
    },
    {
        path: '/Approver_1/Train/Cancelled/view/:id',
        element: <Approver1_CancelTrain />,
    },
    {
        path: '/Approver_1/Train/Pending_Admin/view/:id',
        element: <Approver1_adminApproverTrain />,
    },
    {
        path: '/Approver_1/Train/Pending_spoc/view/:id',
        element: <Approver1_SpocApproverTrain />,
    },
    {
        path: '/Approver_1/Train/Undercorrelation/view/:id',
        element: <Approver1_UndercorrelationTrain />,
    },
    {
        path: '/Approver_1/Train/ClearedForBilling/view/:id',
        element: <Approver1_ClearedForBillingTrain />,
    },
    {
        path: '/Approver_1/Train/Unpaid/view/:id',
        element: <Approver1_UnpaidTrain />,
    },
    {
        path: '/Approver_1/Train/Paid/view/:id',
        element: <Approver1_PaidTrain />,
    },

    //Flight
    {
        path: '/Approver_1/Flight',
        element: <Approver1_Flight />,
    },
    {
        path: '/Approver_1/Flight/ActiveAssigned/view/:id',
        element: <Approver1_AssignedFlight />,
    },
    {
        path: '/Approver_1/Flight/ActiveUnAssigned/view/:id',
        element: <Approver1_UnassignedFlight />,
    },
    {
        path: '/Approver_1/Flight/Archived/view/:id',
        element: <Approver1_ArchivedFlight />,
    },
    {
        path: '/Approver_1/Flight/Cancelled/view/:id',
        element: <Approver1_CancelFlight />,
    },
    {
        path: '/Approver_1/Flight/Pending_Admin/view/:id',
        element: <Approver1_adminApproverFlight />,
    },
    {
        path: '/Approver_1/Flight/Pending_spoc/view/:id',
        element: <Approver1_SpocApproverFlight />,
    },
    {
        path: '/Approver_1/Flight/Undercorrelation/view/:id',
        element: <Approver1_UndercorrelationFlight />,
    },
    {
        path: '/Approver_1/Flight/ClearedForBilling/view/:id',
        element: <Approver1_ClearedForBillingFlight />,
    },
    {
        path: '/Approver_1/Flight/Unpaid/view/:id',
        element: <Approver1_UnpaidFlight />,
    },
    {
        path: '/Approver_1/Flight/Paid/view/:id',
        element: <Approver1_PaidFlight />,
    },

//Approver2
{
    path: '/Approver2/Dashboard',
    element: <Dashborad_Approver2 />,
},

//Taxi
{
    path: '/Approver_2/Taxi',
    element: <Approver2_Taxi />,
},
{
    path: '/Approver_2/Taxi/ActiveAssigned/view/:id',
    element: <Approver2_AssignedTaxi />,
},
{
    path: '/Approver_2/Taxi/ActiveUnAssigned/view/:id',
    element: <Approver2_UnassignedTaaxi />,
},
{
    path: '/Approver_2/Taxi/Archived/view/:id',
    element: <Approver2_ArchivedTaxi />,
},
{
    path: '/Approver_2/Taxi/Cancelled/view/:id',
    element: <Approver2_CancelTaxi />,
},
{
    path: '/Approver_2/Taxi/Pending_Admin/view/:id',
    element: <Approver2_adminApproverTaxi />,
},
{
    path: '/Approver_2/Taxi/Pending_spoc/view/:id',
    element: <Approver2_SpocApproverTaxi />,
},
{
    path: '/Approver_2/Taxi/Undercorrelation/view/:id',
    element: <Approver2_UndercorrelationTaxi />,
},
{
    path: '/Approver_2/Taxi/ClearedForBilling/view/:id',
    element: <Approver2_ClearedForBillingTaxi />,
},
{
    path: '/Approver_2/Taxi/Unpaid/view/:id',
    element: <Approver2_UnpaidTaxi />,
},
{
    path: '/Approver_2/Taxi/Paid/view/:id',
    element: <Approver2_PaidTaxi />,
},

//Bus
{
    path: '/Approver_2/Bus',
    element: <Approver2_Bus />,
},
{
    path: '/Approver_2/Bus/ActiveAssigned/view/:id',
    element: <Approver2_AssignedBus />,
},
{
    path: '/Approver_2/Bus/ActiveUnAssigned/view/:id',
    element: <Approver2_UnassignedBus />,
},
{
    path: '/Approver_2/Bus/Archived/view/:id',
    element: <Approver2_ArchivedBus />,
},
{
    path: '/Approver_2/Bus/Cancelled/view/:id',
    element: <Approver2_CancelBus />,
},
{
    path: '/Approver_2/Bus/Pending_Admin_Approval/view/:id',
    element: <Approver2_adminApproverBus />,
},
{
    path: '/Approver_2/Bus/Pending_spoc_Approval/view/:id',
    element: <Approver2_SpocApproverBus />,
},
{
    path: '/Approver_2/Bus/Undercorrelation/view/:id',
    element: <Approver2_UndercorrelationBus />,
},
{
    path: '/Approver_2/Bus/ClearedForBilling/view/:id',
    element: <Approver2_ClearedForBillingBus />,
},
{
    path: '/Approver_2/Bus/Unpaid/view/:id',
    element: <Approver2_UnpaidBus />,
},
{
    path: '/Approver_2/Bus/Paid/view/:id',
    element: <Approver2_PaidBus />,
},

//Hotel
{
    path: '/Approver_2/Hotel',
    element: <Approver2_Hotel />,
},
{
    path: '/Approver_2/Hotel/ActiveAssigned/view/:id',
    element: <Approver2_AssignedHotel />,
},
{
    path: '/Approver_2/Hotel/ActiveUnAssigned/view/:id',
    element: <Approver2_UnassignedHotel />,
},
{
    path: '/Approver_2/Hotel/Archived/view/:id',
    element: <Approver2_ArchivedHotel />,
},
{
    path: '/Approver_2/Hotel/Cancelled/view/:id',
    element: <Approver2_CancelHotel />,
},
{
    path: '/Approver_2/Hotel/Pending_Admin_Approval/view/:id',
    element: <Approver2_adminApproverHotel />,
},
{
    path: '/Approver_2/Hotel/Pending_spoc_Approval/view/:id',
    element: <Approver2_SpocApproverHotel />,
},
{
    path: '/Approver_2/Hotel/Undercorrelation/view/:id',
    element: <Approver2_UndercorrelationHotel />,
},
{
    path: '/Approver_2/Hotel/ClearedForBilling/view/:id',
    element: <Approver2_ClearedForBillingHotel />,
},
{
    path: '/Approver_2/Hotel/Unpaid/view/:id',
    element: <Approver2_UnpaidHotel />,
},
{
    path: '/Approver_2/Hotel/Paid/view/:id',
    element: <Approver2_PaidHotel />,
},
//Train
{
    path: '/Approver_2/Train',
    element: <Approver2_Train />,
},
{
    path: '/Approver_2/Train/ActiveAssigned/view/:id',
    element: <Approver2_AssignedTrain />,
},
{
    path: '/Approver_2/Train/ActiveUnAssigned/view/:id',
    element: <Approver2_UnassignedTrain />,
},
{
    path: '/Approver_2/Train/Archived/view/:id',
    element: <Approver2_ArchivedTrain />,
},
{
    path: '/Approver_2/Train/Cancelled/view/:id',
    element: <Approver2_CancelTrain />,
},
{
    path: '/Approver_2/Train/Pending_Admin/view/:id',
    element: <Approver2_adminApproverTrain />,
},
{
    path: '/Approver_2/Train/Pending_spoc/view/:id',
    element: <Approver2_SpocApproverTrain />,
},
{
    path: '/Approver_2/Train/Undercorrelation/view/:id',
    element: <Approver2_UndercorrelationTrain />,
},
{
    path: '/Approver_2/Train/ClearedForBilling/view/:id',
    element: <Approver2_ClearedForBillingTrain />,
},
{
    path: '/Approver_2/Train/Unpaid/view/:id',
    element: <Approver2_UnpaidTrain />,
},
{
    path: '/Approver_2/Train/Paid/view/:id',
    element: <Approver2_PaidTrain />,
},

//Flight
{
    path: '/Approver_2/Flight',
    element: <Approver2_Flight />,
},
{
    path: '/Approver_2/Flight/ActiveAssigned/view/:id',
    element: <Approver2_AssignedFlight />,
},
{
    path: '/Approver_2/Flight/ActiveUnAssigned/view/:id',
    element: <Approver2_UnassignedFlight />,
},
{
    path: '/Approver_2/Flight/Archived/view/:id',
    element: <Approver2_ArchivedFlight />,
},
{
    path: '/Approver_2/Flight/Cancel/view/:id',
    element: <Approver2_CancelFlight />,
},
{
    path: '/Approver_2/Flight/Pending_Admin/view/:id',
    element: <Approver2_adminApproverFlight />,
},
{
    path: '/Approver_2/Flight/Pending_spoc/view/:id',
    element: <Approver2_SpocApproverFlight />,
},
{
    path: '/Approver_2/Flight/Undercorrelation/view/:id',
    element: <Approver2_UndercorrelationFlight />,
},
{
    path: '/Approver_2/Flight/ClearedForBilling/view/:id',
    element: <Approver2_ClearedForBillingFlight />,
},
{
    path: '/Approver_2/Flight/Unpaid/view/:id',
    element: <Approver2_UnpaidFlight />,
},
{
    path: '/Approver_2/Flight/Paid/view/:id',
    element: <Approver2_PaidFlight />,
},


    //EMPLOYEE
    //Taxi
    {
        path: '/Employee/Taxi',
        element: <Employee_Taxi/>,
    },
    {
        path: '/Employee/Taxi/Current/view/:id',
        element: <Employee_CurrentTaxi/>,
    },
    {
        path: '/Employee/Taxi/Upcoming/view/:id',
        element: <Employee_UpcomingtTaxi/>,
    },
    {
        path: '/Employee/Taxi/Archived/view/:id',
        element: <Employee_ArchivedTaxi/>,
    },
    {
        path: '/Employee/Taxi/Cancelled/view/:id',
        element: <Employee_CancelledTaxi/>,
    },
    {
        path: '/Employee/Taxi/AddTaxiBooking',
        element: <Employee_AddTaxiBooking/>,
    },
    //BUS
    {
        path: '/Employee/Bus',
        element: <Employee_Bus/>,
    },
    {
        path: '/Employee/Bus/Current/view/:id',
        element: <Employee_CurrentBus/>,
    },
    {
        path: '/Employee/Bus/Upcoming/view/:id',
        element: <Employee_UpcomingtBus/>,
    },
    {
        path: '/Employee/Bus/Archived/view/:id',
        element: <Employee_ArchivedBus/>,
    },
    {
        path: '/Employee/Bus/Cancelled/view/:id',
        element: <Employee_CancelledBus/>,
    },
    {
        path: '/Employee/Bus/AddBusBooking',
        element: <Employee_AddBusBooking/>,
    },
    //TRAIN
    {
        path: '/Employee/Train',
        element: <Employee_Train/>,
    },
    {
        path: '/Employee/Train/Current/view/:id',
        element: <Employee_CurrentTrain/>,
    },
    {
        path: '/Employee/Train/Upcoming/view/:id',
        element: <Employee_UpcomingtTrain/>,
    },
    {
        path: '/Employee/Train/Archived/view/:id',
        element: <Employee_ArchivedTrain/>,
    },
    {
        path: '/Employee/Train/Cancelled/view/:id',
        element: <Employee_CancelledTrain/>,
    },
    {
        path: '/Employee/Train/AddTrainBooking',
        element: <Employee_AddTrainBooking/>,
    },
    //HOTEL
    {
        path: '/Employee/Hotel',
        element: <Employee_Hotel/>,
    },
    {
        path: '/Employee/Hotel/Current/view/:id',
        element: <Employee_CurrentHotel/>,
    },
    {
        path: '/Employee/Hotel/Upcoming/view/:id',
        element: <Employee_UpcomingtHotel/>,
    },
    {
        path: '/Employee/Hotel/Archived/view/:id',
        element: <Employee_ArchivedHotel/>,
    },
    {
        path: '/Employee/Hotel/Cancelled/view/:id',
        element: <Employee_CancelledHotel/>,
    },
    {
        path: '/Employee/Hotel/AddHotelBooking',
        element: <Employee_AddHotelBooking/>,
    },
    //FLIGHT
    {
        path: '/Employee/Flight',
        element: <Employee_Flight/>,
    },
    {
        path: '/Employee/Flight/Current/view/:id',
        element: <Employee_CurrentFlight/>,
    },
    {
        path: '/Employee/Flight/Upcoming/view/:id',
        element: <Employee_UpcomingtFlight/>,
    },
    {
        path: '/Employee/Flight/Archived/view/:id',
        element: <Employee_ArchivedFlight/>,
    },
    {
        path: '/Employee/Flight/Cancelled/view/:id',
        element: <Employee_CancelledFlight/>,
    },
    {
        path: '/Employee/Flight/AddFlightBooking',
        element: <Employee_AddFlightBooking/>,
    },
    // analytics page
    {
        path: '/analytics',
        element: <Analytics />,
    },
    // finance page
    {
        path: '/finance',
        element: <Finance />,
    },
    // crypto page
    {
        path: '/crypto',
        element: <Crypto />,
    },
    {
        path: '/apps/todolist',
        element: <Todolist />,
    },
    {
        path: '/apps/notes',
        element: <Notes />,
    },
    {
        path: '/apps/contacts',
        element: <Contacts />,
    },
    {
        path: '/apps/mailbox',
        element: <Mailbox />,
    },
    {
        path: '/apps/invoice/list',
        element: <List />,
    },
    // Apps page
    {
        path: '/apps/chat',
        element: <Chat />,
    },
    {
        path: '/apps/scrumboard',
        element: <Scrumboard />,
    },
    {
        path: '/apps/calendar',
        element: <Calendar />,
    },
    // preview page
    {
        path: '/apps/invoice/preview',
        element: <Preview />,
    },
    {
        path: '/apps/invoice/add',
        element: <Add />,
    },
    {
        path: '/apps/invoice/edit',
        element: <Edit />,
    },
    // components page
    {
        path: '/components/tabs',
        element: <Tabs />,
    },
    {
        path: '/components/accordions',
        element: <Accordians />,
    },
    {
        path: '/components/modals',
        element: <Modals />,
    },
    {
        path: '/components/cards',
        element: <Cards />,
    },
    {
        path: '/components/carousel',
        element: <Carousel />,
    },
    {
        path: '/components/countdown',
        element: <Countdown />,
    },
    {
        path: '/components/counter',
        element: <Counter />,
    },
    {
        path: '/components/sweetalert',
        element: <SweetAlert />,
    },
    {
        path: '/components/timeline',
        element: <Timeline />,
    },
    {
        path: '/components/notifications',
        element: <Notification />,
    },
    {
        path: '/components/media-object',
        element: <MediaObject />,
    },
    {
        path: '/components/list-group',
        element: <ListGroup />,
    },
    {
        path: '/components/pricing-table',
        element: <PricingTable />,
    },
    {
        path: '/components/lightbox',
        element: <LightBox />,
    },
    // elements page
    {
        path: '/elements/alerts',
        element: <Alerts />,
    },
    {
        path: '/elements/avatar',
        element: <Avatar />,
    },
    {
        path: '/elements/badges',
        element: <Badges />,
    },
    {
        path: '/elements/breadcrumbs',
        element: <Breadcrumbs />,
    },
    {
        path: '/elements/buttons',
        element: <Buttons />,
    },
    {
        path: '/elements/buttons-group',
        element: <Buttongroups />,
    },
    {
        path: '/elements/color-library',
        element: <Colorlibrary />,
    },
    {
        path: '/elements/dropdown',
        element: <DropdownPage />,
    },
    {
        path: '/elements/infobox',
        element: <Infobox />,
    },
    {
        path: '/elements/jumbotron',
        element: <Jumbotron />,
    },
    {
        path: '/elements/loader',
        element: <Loader />,
    },
    {
        path: '/elements/pagination',
        element: <Pagination />,
    },
    {
        path: '/elements/popovers',
        element: <Popovers />,
    },
    {
        path: '/elements/progress-bar',
        element: <Progressbar />,
    },
    {
        path: '/elements/search',
        element: <Search />,
    },
    {
        path: '/elements/tooltips',
        element: <Tooltip />,
    },
    {
        path: '/elements/treeview',
        element: <Treeview />,
    },
    {
        path: '/elements/typography',
        element: <Typography />,
    },

    // charts page
    {
        path: '/charts',
        element: <Charts />,
    },
    // widgets page
    {
        path: '/widgets',
        element: <Widgets />,
    },
    //  font-icons page
    {
        path: '/font-icons',
        element: <FontIcons />,
    },
    //  Drag And Drop page
    {
        path: '/dragndrop',
        element: <DragAndDrop />,
    },
    //  Tables page
    {
        path: '/tables',
        element: <Tables />,
    },
    // Data Tables
    {
        path: '/datatables/basic',
        element: <Basic />,
    },
    {
        path: '/datatables/advanced',
        element: <Advanced />,
    },
    {
        path: '/datatables/skin',
        element: <Skin />,
    },
    {
        path: '/datatables/order-sorting',
        element: <OrderSorting />,
    },
    {
        path: '/datatables/multi-column',
        element: <MultiColumn />,
    },
    {
        path: '/datatables/multiple-tables',
        element: <MultipleTables />,
    },
    {
        path: '/datatables/alt-pagination',
        element: <AltPagination />,
    },
    {
        path: '/datatables/checkbox',
        element: <Checkbox />,
    },
    {
        path: '/datatables/range-search',
        element: <RangeSearch />,
    },
    {
        path: '/datatables/export',
        element: <Export />,
    },
    {
        path: '/datatables/column-chooser',
        element: <ColumnChooser />,
    },
    // Users page
    {
        path: '/users/profile',
        element: <Profile />,
    },
    {
        path: '/users/user-account-settings',
        element: <AccountSetting />,
    },
    // pages
    {
        path: '/pages/knowledge-base',
        element: <KnowledgeBase />,
    },
    {
        path: '/pages/contact-us-boxed',
        element: <ContactUsBoxed />,
        layout: 'blank',
    },
    {
        path: '/pages/contact-us-cover',
        element: <ContactUsCover />,
        layout: 'blank',
    },
    {
        path: '/pages/faq',
        element: <Faq />,
    },
    {
        path: '/pages/coming-soon-boxed',
        element: <ComingSoonBoxed />,
        layout: 'blank',
    },
    {
        path: '/pages/coming-soon-cover',
        element: <ComingSoonCover />,
        layout: 'blank',
    },
    {
        path: '/pages/error404',
        element: <ERROR404 />,
        layout: 'blank',
    },
    {
        path: '/pages/error500',
        element: <ERROR500 />,
        layout: 'blank',
    },
    {
        path: '/pages/error503',
        element: <ERROR503 />,
        layout: 'blank',
    },
    {
        path: '/pages/maintenence',
        element: <Maintenence />,
        layout: 'blank',
    },
    //Authentication
    {
        path: '/auth/boxed-signin',
        element: <LoginBoxed />,
        layout: 'blank',
    },
    {
        path: '/auth/boxed-signup',
        element: <RegisterBoxed />,
        layout: 'blank',
    },
    {
        path: '/auth/boxed-lockscreen',
        element: <UnlockBoxed />,
        layout: 'blank',
    },
    {
        path: '/auth/boxed-password-reset',
        element: <RecoverIdBoxed />,
        layout: 'blank',
    },
    {
        path: '/auth/cover-login',
        element: <LoginCover />,
        layout: 'blank',
    },
    {
        path: '/auth/cover-register',
        element: <RegisterCover />,
        layout: 'blank',
    },
    {
        path: '/auth/cover-lockscreen',
        element: <UnlockCover />,
        layout: 'blank',
    },
    {
        path: '/auth/cover-password-reset',
        element: <RecoverIdCover />,
        layout: 'blank',
    },
    //forms page
    {
        path: '/forms/basic',
        element: <FormBasic />,
    },
    {
        path: '/forms/input-group',
        element: <FormInputGroup />,
    },
    {
        path: '/forms/layouts',
        element: <FormLayouts />,
    },
    {
        path: '/forms/validation',
        element: <Validation />,
    },
    {
        path: '/forms/input-mask',
        element: <InputMask />,
    },
    {
        path: '/forms/select2',
        element: <Select2 />,
    },
    {
        path: '/forms/touchspin',
        element: <Touchspin />,
    },
    {
        path: '/forms/checkbox-radio',
        element: <CheckBoxRadio />,
    },
    {
        path: '/forms/switches',
        element: <Switches />,
    },
    {
        path: '/forms/wizards',
        element: <Wizards />,
    },
    {
        path: '/forms/file-upload',
        element: <FileUploadPreview />,
    },
    {
        path: '/forms/quill-editor',
        element: <QuillEditor />,
    },
    {
        path: '/forms/markdown-editor',
        element: <MarkDownEditor />,
    },
    {
        path: '/forms/date-picker',
        element: <DateRangePicker />,
    },
    {
        path: '/forms/clipboard',
        element: <Clipboard />,
    },
    {
        path: '/about',
        element: <About />,
        layout: 'blank',
    },
    {
        path: '*',
        element: <Error />,
        layout: 'blank',
    },
];

export { routes };
