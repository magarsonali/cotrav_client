import { elementClosest } from '@fullcalendar/core/internal';
import { lazy } from 'react';
import Masterbookingform from '../pages/Employee/UnifiedBookings/Unifiedbookingform';

const Index = lazy(() => import('../pages/Index'));
const Signup = lazy(() => import('../pages/signup'));
// const NotFound = lazy(() => import('../pages/Pages/NotFound'));
const Esclation = lazy(() => import('../pages/EscalationMatrix'));
const Innovativelogin = lazy(() => import('../pages/Innovativelogin'));
const GetitRentLogin = lazy(() => import('../pages/GetitRentLogin'));
const Tcslogin = lazy(() => import('../pages/TCSlogin'));

//ADMIN
const Admindashboard = lazy(() => import('../pages/Admin/AdminDashboard'));
const AdminTaxi = lazy(() => import('../pages/Admin/TaxiBooking/Taxi'));
const AdminUnassignedTaxi = lazy(() => import('../pages/Admin/TaxiBooking/TaxiDetails'));
const AdminTaxiInvoiceDetails = lazy(() => import('../pages/Admin/TaxiBooking/TaxiInvoiceDetails'));
const AdminSearchTaxi = lazy(() => import('../pages/Admin/TaxiBooking/Search'));

const AdminBus = lazy(() => import('../pages/Admin/BusBooking/Bus'));
const AdminBusDetails = lazy(() => import('../pages/Admin/BusBooking/Bus Details'));
const AdminBusInvoiceDetail = lazy(() => import('../pages/Admin/BusBooking/BusInvoiceDetail'));
const AdminSearchBus = lazy(() => import('../pages/Admin/BusBooking/SearchBus'));
// const AdminSerchBusDetails = lazy(()=> import('../pages/Admin/BusBooking/SerachBusDetails'));

const AdminTrain = lazy(() => import('../pages/Admin/TrainBooking/Train'));
const AdminTrainDetail = lazy(() => import('../pages/Admin/TrainBooking/TrainDetails'));
const AdminTrainInvoiceDetail = lazy(() => import('../pages/Admin/TrainBooking/TrainInvoiceDetail'));
const AdminSearchTrain = lazy(() => import('../pages/Admin/TrainBooking/SearchTrain'));
// const AdminSearchTrainDetails =lazy(()=> import('../pages/Admin/TrainBooking/SearchTrainDeatils'))

const AdminHotel = lazy(() => import('../pages/Admin/HotelBooking/Hotel'));
const AdminHotelDetail = lazy(() => import('../pages/Admin/HotelBooking/HotelDetail'));
const AdminHotelInvoiceDetail = lazy(() => import('../pages/Admin/HotelBooking/HotelInvoiceDetail'));
const AdminSearchHotel = lazy(() => import('../pages/Admin/HotelBooking/SearchHotel'));

const AdminFlight = lazy(() => import('../pages/Admin/FlightBooking/Flight'));
const AdminFlightDetail = lazy(() => import('../pages/Admin/FlightBooking/FlightDetail'));
const AdminFlightInvoiceDetail = lazy(() => import('../pages/Admin/FlightBooking/FlightInvoiceDetail'));
const AdminSearchFlight = lazy(() => import('../pages/Admin/FlightBooking/SearchFlight'));

const AdminEmployeee = lazy(() => import('../pages/Admin/Employee/Employee'));
const AdminDetails = lazy(() => import('../pages/Admin/Employee/Details'));

const AdminAssessmentCode = lazy(() => import('../pages/Admin/AssessmentCode'));
const AdminBill = lazy(() => import('../pages/Admin/Bill'));
// const AdminEmployee = lazy(() => import('../pages/Admin/Employee'));
const AdminGroup = lazy(() => import('../pages/Admin/Group'));
const AdminMeal = lazy(() => import('../pages/Admin/Meal'));
const AdminRates = lazy(() => import('../pages/Admin/Rates'));
const AdminSubGroup = lazy(() => import('../pages/Admin/SubGroup'));
const AdminTaxiEmployee = lazy(() => import('../pages/Admin/TaxiEmployee'));
const AdminSpoc = lazy(() => import('../pages/Admin/Spoc'));
const Admin_UnifiedBooking = lazy(() => import('../pages/Admin/UnifiedBooking/UnifiedBooking'));
const Admin_Invoice = lazy(() => import('../pages/Admin/Invoice'));
const Admin_WaterBottleDetails = lazy(() => import('../pages/Admin/WaterBottle/WaterBottleDetails'));
const Admin_WaterBottle = lazy(() => import('../pages/Admin/WaterBottle/WaterBottle'));

//SPOC 
const Dashborad_spoc = lazy(() => import('../pages/Spoc/Dashborad'));
const Spoc_Taxi = lazy(() => import('../pages/Spoc/TaxiBooking/Taxi'));
const Spoc_TaxiDetail = lazy(() => import('../pages/Spoc/TaxiBooking/TaxiDetail'));
const Spoc_TaxiInvoiceDetail = lazy(() => import('../pages/Spoc/TaxiBooking/TaxiInvoiceDetail'));
const Spoc_ClearedForBillingTaxi = lazy(() => import('../pages/Spoc/TaxiBooking/SeachTaxi'));
const AddTaxiBooking = lazy(() => import('../pages/Spoc/TaxiBooking/AddTaxiBooking'));
const Spoc_Employee = lazy(() => import('../pages/Spoc/Employee'));

const Spoc_Bus = lazy(() => import('../pages/Spoc/BusBooking/Bus'));
const Spoc_BusDetail = lazy(() => import('../pages/Spoc/BusBooking/BusDetail'));
const Spoc_CancelBus = lazy(() => import('../pages/Spoc/BusBooking/SearchBus'));
const Spoc_BusInvoiceDetail = lazy(() => import('../pages/Spoc/BusBooking/BusInvoiceDetail'));
const AddBusBooking = lazy(() => import('../pages/Spoc/BusBooking/AddBusBooking'));

const Spoc_Hotel = lazy(() => import('../pages/Spoc/HotelBooking/Hotel'));
const Spoc_HotelDetail = lazy(() => import('../pages/Spoc/HotelBooking/HotelDetail'));
const Spoc_HotelInvoiceDetail = lazy(() => import('../pages/Spoc/HotelBooking/HotelInvoiceDetail'));
const Spoc_PaidHotel = lazy(() => import('../pages/Spoc/HotelBooking/SearchHotel'));
const AddHotelBooking = lazy(() => import('../pages/Spoc/HotelBooking/AddHotelBooking'));

const Spoc_Train = lazy(() => import('../pages/Spoc/TrainBooking/Train'));
const Spoc_TrainDetail = lazy(() => import('../pages/Spoc/TrainBooking/TrainDetail'));
const Spoc_ArchivedTrain = lazy(() => import('../pages/Spoc/TrainBooking/TrainInvoiceDetail'));
const Spoc_adminApproverTrain = lazy(() => import('../pages/Spoc/TrainBooking/SearchTrain'));
const Spoc_TrainInvoiceDetail = lazy(() => import('../pages/Spoc/TrainBooking/TrainInvoiceDetail'));
const AddTrainBooking = lazy(() => import('../pages/Spoc/TrainBooking/AddTrainBooking'));

const Spoc_Flight = lazy(() => import('../pages/Spoc/FlightBooking/Flight'));
const Spoc_FlightDetail = lazy(() => import('../pages/Spoc/FlightBooking/FlightDetail'));
const Spoc_FlightInvoiceDetail = lazy(() => import('../pages/Spoc/FlightBooking/FlightInvoiceDetail'));
const Spoc_PaidFlight = lazy(() => import('../pages/Spoc/FlightBooking/SeachFlight'));
const AddFlightBooking = lazy(() => import('../pages/Spoc/FlightBooking/AddFlightBooking'));
const Spoc_UnifiedBooking = lazy(() => import('../pages/Spoc/UnifiedBookiing/UnifiedBooking'));

//Approver1
const Dashborad_Approver1 = lazy(() => import('../pages/Approver1/Dashborad'));
const Approver1_Taxi = lazy(() => import('../pages/Approver1/TaxiBooking/Taxi'));
const Approver1_TaxiDetail = lazy(() => import('../pages/Approver1/TaxiBooking/TaxiDetail'));
const Approver1_TaxiInvoiceDetail = lazy(() => import('../pages/Approver1/TaxiBooking/TaxiInvoiceDetail'));

const Approver1_Bus = lazy(() => import('../pages/Approver1/BusBooking/Bus'));
const Approver1_BusDetail = lazy(() => import('../pages/Approver1/BusBooking/BusDetail'));
const Approver1_BusInvoiceDetail = lazy(() => import('../pages/Approver1/BusBooking/BusInvoiceDetail'));

const Approver1_Hotel = lazy(() => import('../pages/Approver1/HotelBooking/Hotel'));
const Approver1_HotelDetail = lazy(() => import('../pages/Approver1/HotelBooking/HotelDetail'));
const Approver1_HotelInvoiceDetail = lazy(() => import('../pages/Approver1/HotelBooking/HotelInvoiceDetail'));

const Approver1_Train = lazy(() => import('../pages/Approver1/TrainBooking/Train'));
const Approver1_TrainDetail = lazy(() => import('../pages/Approver1/TrainBooking/TrainDetail'));
const Approver1_TrainInvoiceDetail = lazy(() => import('../pages/Approver1/TrainBooking/TrainInvoiceDetail'));

const Approver1_Flight = lazy(() => import('../pages/Approver1/FlightBooking/Flight'));
const Approver1_FlightDetail = lazy(() => import('../pages/Approver1/FlightBooking/FlightDetail'));
const Approver1_UnifiedBooking = lazy(() => import('../pages/Approver1/UnifiedBookings/UnifiedBookings'));
// const Approver1_ArchivedFlight = lazy(() => import('../pages/Approver1/FlightBooking/ArchivedFlightDetails'));
// const Approver1_CancelFlight = lazy(() => import('../pages/Approver1/FlightBooking/CancelFlightDetails'));


//EMPLOYEE

const EmployeeDashboard = lazy(() => import('../pages/Employee/EmployeeDashboard'));
const Employee_Taxi = lazy(() => import('../pages/Employee/TaxiBooking/Taxi'));
const Employee_TaxiDetail = lazy(() => import('../pages/Employee/TaxiBooking/TaxiDetail'));
const Employee_AddTaxiBooking = lazy(() => import('../pages/Employee/TaxiBooking/AddTaxiBooking'));

const Employee_Bus = lazy(() => import('../pages/Employee/BusBooking/Bus'));
const Employee_BusDetail = lazy(() => import('../pages/Employee/BusBooking/BusDetail'));
const Employee_AddBusBooking = lazy(() => import('../pages/Employee/BusBooking/AddBusBooking'));

const Employee_Train = lazy(() => import('../pages/Employee/TrainBooking/Train'));
const Employee_TrainDetail = lazy(() => import('../pages/Employee/TrainBooking/TrainDetail'));
const Employee_AddTrainBooking = lazy(() => import('../pages/Employee/TrainBooking/AddTrainBooking'));

const Employee_Hotel = lazy(() => import('../pages/Employee/HotelBooking/Hotel'));
const Employee_HotelDetail = lazy(() => import('../pages/Employee/HotelBooking/HotelDetail'));
const Employee_AddHotelBooking = lazy(() => import('../pages/Employee/HotelBooking/AddHotelBooking'));

const Employee_Flight = lazy(() => import('../pages/Employee/FlightBooking/Flight'));
const Employee_FlightDetail = lazy(() => import('../pages/Employee/FlightBooking/FlightDetail'));
const Employee_AddFlightBooking = lazy(() => import('../pages/Employee/FlightBooking/AddFlightBooking'));

const Employee_AddUnifiedBooking = lazy(() => import('../pages/Employee/UnifiedBookings/Unifiedbookingform'));
const Employee_UnifiedBooking = lazy(() => import('../pages/Employee/UnifiedBookings/UnifiedBooking'));
const Unifiedform = lazy(() => import('../pages/Employee/UnifiedBookings/Unifiedform'));
//Approver 2
const Dashborad_Approver2 = lazy(() => import('../pages/Approver2/Dashbord'));
const Approver2_Taxi = lazy(() => import('../pages/Approver2/TaxiBooking/Taxi'));
const Approver2_TaxiDetail = lazy(() => import('../pages/Approver2/TaxiBooking/TaxiDetail'));
const Approver2_TaxiInvoiceDetail = lazy(() => import('../pages/Approver2/TaxiBooking/TaxiInvoiceDetail'));

const Approver2_Bus = lazy(() => import('../pages/Approver2/BusBookings/Bus'));
const Approver2_BusDetail = lazy(() => import('../pages/Approver2/BusBookings/BusDetail'));
const Approver2_BusInvoiceDetail = lazy(() => import('../pages/Approver2/BusBookings/BusInvoiceDetail'));

const Approver2_Hotel = lazy(() => import('../pages/Approver2/HotelBooking/Hotel'));
const Approver2_HotelDetail = lazy(() => import('../pages/Approver2/HotelBooking/HotelDetail'));
const Approver2_HotelInvoiceDetail = lazy(() => import('../pages/Approver2/HotelBooking/HotelInvoiceDetail'));

const Approver2_Train = lazy(() => import('../pages/Approver2/TrainBooking/Train'));
const Approver2_TrainDetail = lazy(() => import('../pages/Approver2/TrainBooking/TrainDetail'));
const Approver2_TrainInvoiceDetail = lazy(() => import('../pages/Approver2/TrainBooking/TrainInvoiceDetail'));

const Approver2_Flight = lazy(() => import('../pages/Approver2/FlightBooking/Flight'));
const Approver2_FlightDetail = lazy(() => import('../pages/Approver2/FlightBooking/FlightDetail'));
const Approver2_FlightInvoiceDetail = lazy(() => import('../pages/Approver2/FlightBooking/FlightInvoiceDetail'));

const Approver2_UnifiedBooking = lazy(() => import('../pages/Approver2/UnifiedBookings/UnifiedBookings'))

const Analytics = lazy(() => import('../pages/Analytics'));
const Finance = lazy(() => import('../pages/Finance'));
// const Crypto = lazy(() => import('../pages/Crypto'));
// const Todolist = lazy(() => import('../pages/Apps/Todolist'));
// const Mailbox = lazy(() => import('../pages/Apps/Mailbox'));
// const Notes = lazy(() => import('../pages/Apps/Notes'));
// const Contacts = lazy(() => import('../pages/Apps/Contacts'));
// const Chat = lazy(() => import('../pages/Apps/Chat'));
// const Scrumboard = lazy(() => import('../pages/Apps/Scrumboard'));
// const Calendar = lazy(() => import('../pages/Apps/Calendar'));
// const List = lazy(() => import('../pages/Apps/Invoice/List'));
// const Preview = lazy(() => import('../pages/Apps/Invoice/Preview'));
// const Add = lazy(() => import('../pages/Apps/Invoice/Add'));
// const Edit = lazy(() => import('../pages/Apps/Invoice/Edit'));
// const Tabs = lazy(() => import('../pages/Components/Tabs'));
// const Accordians = lazy(() => import('../pages/Components/Accordians'));
// const Modals = lazy(() => import('../pages/Components/Modals'));
// const Cards = lazy(() => import('../pages/Components/Cards'));
// const Carousel = lazy(() => import('../pages/Components/Carousel'));
// const Countdown = lazy(() => import('../pages/Components/Countdown'));
// const Counter = lazy(() => import('../pages/Components/Counter'));
// const SweetAlert = lazy(() => import('../pages/Components/SweetAlert'));
// const Timeline = lazy(() => import('../pages/Components/Timeline'));
// const Notification = lazy(() => import('../pages/Components/Notification'));
// const MediaObject = lazy(() => import('../pages/Components/MediaObject'));
// const ListGroup = lazy(() => import('../pages/Components/ListGroup'));
// const PricingTable = lazy(() => import('../pages/Components/PricingTable'));
// const LightBox = lazy(() => import('../pages/Components/LightBox'));
// const Alerts = lazy(() => import('../pages/Elements/Alerts'));
// const Avatar = lazy(() => import('../pages/Elements/Avatar'));
// const Badges = lazy(() => import('../pages/Elements/Badges'));
// const Breadcrumbs = lazy(() => import('../pages/Elements/Breadcrumbs'));
// const Buttons = lazy(() => import('../pages/Elements/Buttons'));
// const Buttongroups = lazy(() => import('../pages/Elements/Buttongroups'));
// const Colorlibrary = lazy(() => import('../pages/Elements/Colorlibrary'));
// const DropdownPage = lazy(() => import('../pages/Elements/DropdownPage'));
// const Infobox = lazy(() => import('../pages/Elements/Infobox'));
// const Jumbotron = lazy(() => import('../pages/Elements/Jumbotron'));
// const Loader = lazy(() => import('../pages/Elements/Loader'));
// const Pagination = lazy(() => import('../pages/Elements/Pagination'));
// const Popovers = lazy(() => import('../pages/Elements/Popovers'));
// const Progressbar = lazy(() => import('../pages/Elements/Progressbar'));
// const Search = lazy(() => import('../pages/Elements/Search'));
// const Tooltip = lazy(() => import('../pages/Elements/Tooltip'));
// const Treeview = lazy(() => import('../pages/Elements/Treeview'));
// const Typography = lazy(() => import('../pages/Elements/Typography'));
// const Widgets = lazy(() => import('../pages/Widgets'));
// const FontIcons = lazy(() => import('../pages/FontIcons'));
// const DragAndDrop = lazy(() => import('../pages/DragAndDrop'));
// const Tables = lazy(() => import('../pages/Tables'));
// const Basic = lazy(() => import('../pages/DataTables/Basic'));
// const Advanced = lazy(() => import('../pages/DataTables/Advanced'));
// const Skin = lazy(() => import('../pages/DataTables/Skin'));
// const OrderSorting = lazy(() => import('../pages/DataTables/OrderSorting'));
// const MultiColumn = lazy(() => import('../pages/DataTables/MultiColumn'));
// const MultipleTables = lazy(() => import('../pages/DataTables/MultipleTables'));
// const AltPagination = lazy(() => import('../pages/DataTables/AltPagination'));
// const Checkbox = lazy(() => import('../pages/DataTables/Checkbox'));
// const RangeSearch = lazy(() => import('../pages/DataTables/RangeSearch'));
// const Export = lazy(() => import('../pages/DataTables/Export'));
// const ColumnChooser = lazy(() => import('../pages/DataTables/ColumnChooser'));
const Profile = lazy(() => import('../pages/Users/Profile'));
const Forgot = lazy(() => import('../pages/forgot'));
const Resetpassword = lazy(() => import('../pages/Resetpassword'));

// const KnowledgeBase = lazy(() => import('../pages/Pages/KnowledgeBase'));
// const ContactUsBoxed = lazy(() => import('../pages/Pages/ContactUsBoxed'));
// const ContactUsCover = lazy(() => import('../pages/Pages/ContactUsCover'));
// const Faq = lazy(() => import('../pages/Pages/Faq'));
// const ComingSoonBoxed = lazy(() => import('../pages/Pages/ComingSoonBoxed'));
// const ComingSoonCover = lazy(() => import('../pages/Pages/ComingSoonCover'));
// const ERROR404 = lazy(() => import('../pages/Pages/Error404'));
// const ERROR500 = lazy(() => import('../pages/Pages/Error500'));
// const ERROR503 = lazy(() => import('../pages/Pages/Error503'));
// const Maintenence = lazy(() => import('../pages/Pages/Maintenence'));
// const LoginBoxed = lazy(() => import('../pages/Authentication/LoginBoxed'));
// const RegisterBoxed = lazy(() => import('../pages/Authentication/RegisterBoxed'));
// const UnlockBoxed = lazy(() => import('../pages/Authentication/UnlockBox'));
// const RecoverIdBoxed = lazy(() => import('../pages/Authentication/RecoverIdBox'));
// const LoginCover = lazy(() => import('../pages/Authentication/LoginCover'));
// const RegisterCover = lazy(() => import('../pages/Authentication/RegisterCover'));
// const RecoverIdCover = lazy(() => import('../pages/Authentication/RecoverIdCover'));
// const UnlockCover = lazy(() => import('../pages/Authentication/UnlockCover'));
// const About = lazy(() => import('../pages/About'));
const Error = lazy(() => import('../components/Error'));
// const Charts = lazy(() => import('../pages/Charts'));
// const FormBasic = lazy(() => import('../pages/Forms/Basic'));
// const FormInputGroup = lazy(() => import('../pages/Forms/InputGroup'));
// const FormLayouts = lazy(() => import('../pages/Forms/Layouts'));
// const Validation = lazy(() => import('../pages/Forms/Validation'));
// const InputMask = lazy(() => import('../pages/Forms/InputMask'));
// const Select2 = lazy(() => import('../pages/Forms/Select2'));
// const Touchspin = lazy(() => import('../pages/Forms/TouchSpin'));
// const CheckBoxRadio = lazy(() => import('../pages/Forms/CheckboxRadio'));
// const Switches = lazy(() => import('../pages/Forms/Switches'));
// const Wizards = lazy(() => import('../pages/Forms/Wizards'));
// const FileUploadPreview = lazy(() => import('../pages/Forms/FileUploadPreview'));
// const QuillEditor = lazy(() => import('../pages/Forms/QuillEditor'));
// const MarkDownEditor = lazy(() => import('../pages/Forms/MarkDownEditor'));
// const DateRangePicker = lazy(() => import('../pages/Forms/DateRangePicker'));

const getHomeComponent = () => {
    const hostname = window.location.hostname;
    const parts = hostname.split(".");

    if (parts.length > 2) {
        const subdomain = parts[0];

        switch (subdomain) {
            case "innovatiview":
                return <Innovativelogin />;
            case "demoinnovatiview":
                return <Innovativelogin />;
            case "getitrent":
                return <GetitRentLogin />;
            default:
                // return <Index />;
                return <Tcslogin />
        }
    }

    // return <Index />; // Default for the main domain
    return <Tcslogin />
};

const getLoginComponent = () => {
    const hostname = window.location.hostname;
    const parts = hostname.split(".");

    if (parts.length > 2) {
        const subdomain = parts[0];

        switch (subdomain) {
            case "innovatiview":
                return <Innovativelogin />;
            case "demoinnovatiview":
                return <Innovativelogin />;
            case "getitrent":
                return <GetitRentLogin />;
            default:
                // return <Index />;
                return <Tcslogin />

        }
    }

    // return <Index />; // Default for the main domain
    return <Tcslogin />
};
const routes = [
    {
        path: '/',
        element: getHomeComponent(),
    },
    // dashboard
    // {
    //     path: '/',
    //     element: <Index />,
    //     // layout: 'blank',
    // },
    // {
    //     path:'/Employee/test',
    //     element :<Test/>
    // },
    {
        path: '/login',
        element: getLoginComponent(),
    },
    {
        path: '/LoginTcs',
        element: <Tcslogin />,
    },
    {
        path: '/Escalation_Matrix',
        element: <Esclation />,
    },
    {
        path: '/sign_up',
        element: <Signup />,
        // layout: 'blank',
    },
    {
        path: '/ResetPassword/:encodedEmail',
        element: <Resetpassword />,
        layout: 'blank',
    },
    // {
    //     path: '*',
    //     element: <NotFound/>,
    //     // layout: 'blank',
    // },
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
        path: '/Spoc/Employee',
        element: <Spoc_Employee />,
    },
    {
        path: '/Spoc/Taxi/view/:id',
        element: <Spoc_TaxiDetail />,
    },
    {
        path: '/Spoc/Taxi/Invoice/view/:id',
        element: <Spoc_TaxiInvoiceDetail />,
    },
    {
        path: '/Spoc/Taxi/Search',
        element: <Spoc_ClearedForBillingTaxi />,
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
        path: '/Spoc/Bus/view/:id',
        element: <Spoc_BusDetail />,
    },
    {
        path: '/Spoc/Bus/Search',
        element: <Spoc_CancelBus />,
    },
    {
        path: '/Spoc/Bus/Invoice/view/:id',
        element: <Spoc_BusInvoiceDetail />,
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
        path: '/Spoc/Hotel/view/:id',
        element: <Spoc_HotelDetail />,
    },
    {
        path: '/Spoc/Hotel/Invoice/view/:id',
        element: <Spoc_HotelInvoiceDetail />,
    },
    {
        path: '/Spoc/Hotel/Search',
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
        path: '/Spoc/Train/view/:id',
        element: <Spoc_TrainDetail />,
    },
    {
        path: '/Spoc/Train/Invoice/view/:id',
        element: <Spoc_ArchivedTrain />,
    },
    {
        path: '/Spoc/Train/Search',
        element: <Spoc_adminApproverTrain />,
    },
    {
        path: '/Spoc/Train/Invoice/view/:id',
        element: <Spoc_TrainInvoiceDetail />,
    },
    {
        path: '/Spoc/Train/AddBooking',
        element: <AddTrainBooking />,
    },

    //Flight
    {
        path: '/Spoc/Flight',
        element: <Spoc_Flight />,
    },
    {
        path: '/Spoc/Flight/view/:id',
        element: <Spoc_FlightDetail />,
    },
    {
        path: '/Spoc/Flight/Invoice/view/:id',
        element: <Spoc_FlightInvoiceDetail />,
    },
    {
        path: '/Spoc/Flight/Search',
        element: <Spoc_PaidFlight />,
    },
    {
        path: '/Spoc/Flight/AddBooking',
        element: <AddFlightBooking />,
    },
    {
        path: '/Spoc/UnifiedBooking',
        element: <Spoc_UnifiedBooking />
    },

    //Approver1
    {
        path: '/Approver1/Dashboard',
        element: <Dashborad_Approver1 />,
    },
    //ADMIN
    {
        path: '/Admin/Dashboard',
        element: <Admindashboard />
    },
    //EMPLOYEE
    {
        path: '/Employee/Dashboard',
        element: <EmployeeDashboard />
    },
    //ADMIN
    //Taxi

    {
        path: '/Admin/Taxi',
        element: <AdminTaxi />
    },
    {
        path: '/Admin/Taxi/view/:id',
        element: <AdminUnassignedTaxi />
    },

    {
        path: '/Admin/Taxi/Invoice/view/:id',
        element: <AdminTaxiInvoiceDetails />
    },
    {
        path: '/Admin/Taxi/SearchTaxi',
        element: <AdminSearchTaxi />
    },

    //BUS

    {
        path: '/Admin/Bus',
        element: <AdminBus />
    },
    {
        path: '/Admin/Bus/view/:id',
        element: <AdminBusDetails />
    },

    {
        path: '/Admin/Bus/Invoice/view/:id',
        element: <AdminBusInvoiceDetail />
    },
    {
        path: '/Admin/Bus/SearchBus',
        element: <AdminSearchBus />
    },
    // {
    //     path:'/Admin/Bus/SearchBusDetails/view/:id',
    //     element:<AdminSerchBusDetails/>
    // },


    // Train
    {
        path: '/Admin/Train',
        element: <AdminTrain />
    },
    {
        path: '/Admin/Train/view/:id',
        element: <AdminTrainDetail />
    },

    {
        path: '/Admin/Train/Invoice/view/:id',
        element: <AdminTrainInvoiceDetail />
    },
    {
        path: '/Admin/Train/SearchTrain',
        element: <AdminSearchTrain />
    },
    // {
    //     path:'/Admin/Train/SearchTrainDetails/view/:id',
    //     element:<AdminSearchTrainDetails/>
    // },
    //Hotel
    {
        path: '/Admin/Hotel',
        element: <AdminHotel />
    },
    {
        path: '/Admin/Hotel/view/:id',
        element: <AdminHotelDetail />
    },

    {
        path: '/Admin/Hotel/Invoice/view/:id',
        element: <AdminHotelInvoiceDetail />
    },
    {
        path: '/Admin/Hotel/SearchHotel',
        element: <AdminSearchHotel />
    },

    //Flight
    {
        path: '/Admin/Flight',
        element: <AdminFlight />
    },
    {
        path: '/Admin/Flight/view/:id',
        element: <AdminFlightDetail />
    },
    {
        path: '/Admin/Flight/Invoice/view/:id',
        element: <AdminFlightInvoiceDetail />
    },
    {
        path: '/Admin/Flight/SearchFlight',
        element: <AdminSearchFlight />
    },
    {
        path: '/Admin/ProjectCode',
        element: <AdminAssessmentCode />
    },
    {
        path: '/Admin/Bills',
        element: <AdminBill />
    },
    // {
    //     path: '/Admin/Employee',
    //     element: <AdminEmployee />
    // },
    {
        path: '/Admin/Group',
        element: <AdminGroup />
    },
    {
        path: '/Admin/Meal',
        element: <AdminMeal />
    },
    {
        path: '/Admin/Rates',
        element: <AdminRates />
    },
    {
        path: '/Admin/SubGroup',
        element: <AdminSubGroup />
    },
    {
        path: '/Admin/TaxiEmployee',
        element: <AdminTaxiEmployee />
    },
    {
        path: '/Admin/Spoc',
        element: <AdminSpoc />
    },

    {
        path: '/Admin/UnifiedBooking',
        element: <Admin_UnifiedBooking />,
    },
    {
        path: '/Admin/Invoice',
        element: <Admin_Invoice />,
    },
    {
        path: '/Admin/WaterBottle',
        element: <Admin_WaterBottle />,
    },
    {
        path: '/Admin/WaterBottle/view/:id',
        element: <Admin_WaterBottleDetails />,
    },
    //Employeee
    {
        path: '/Admin/Employee',
        element: <AdminEmployeee />,

    },
    {
        path: '/Employee/Details',
        element: <AdminDetails />,
    },
    //Approver1
    //Taxi
    {
        path: '/Approver_1/Taxi',
        element: <Approver1_Taxi />,
    },
    {
        path: '/Approver_1/Taxi/view/:id',
        element: <Approver1_TaxiDetail />,
    },
    {
        path: '/Approver_1/Taxi/Invoice/view/:id',
        element: <Approver1_TaxiInvoiceDetail />,
    },

    //Bus
    {
        path: '/Approver_1/Bus',
        element: <Approver1_Bus />,
    },
    {
        path: '/Approver_1/Bus/view/:id',
        element: <Approver1_BusDetail />,
    },
    {
        path: '/Approver_1/Bus/Invoice/view/:id',
        element: <Approver1_BusInvoiceDetail />,
    },

    //Hotel
    {
        path: '/Approver_1/Hotel',
        element: <Approver1_Hotel />,
    },

    {
        path: '/Approver_1/Hotel/view/:id',
        element: <Approver1_HotelDetail />,
    },


    {
        path: '/Approver_1/Hotel/Invoice/view/:id',
        element: <Approver1_HotelInvoiceDetail />,
    },
    //Train
    {
        path: '/Approver_1/Train',
        element: <Approver1_Train />,
    },
    {
        path: '/Approver_1/Train/view/:id',
        element: <Approver1_TrainDetail />,
    },
    {
        path: '/Approver_1/Train/Invoice/view/:id',
        element: <Approver1_TrainInvoiceDetail />,
    },

    //Flight
    {
        path: '/Approver_1/Flight',
        element: <Approver1_Flight />,
    },
    {
        path: '/Approver_1/Flight/view/:id',
        element: <Approver1_FlightDetail />,
    },
    //Unified Bookings
    {
        path: '/Approver_1/UnifiedBooking',
        element: <Approver1_UnifiedBooking />,
    },
    // {
    //     path: '/Approver_1/Flight/Archived/view/:id',
    //     element: <Approver1_ArchivedFlight />,
    // },
    // {
    //     path: '/Approver_1/Flight/Cancelled/view/:id',
    //     element: <Approver1_CancelFlight />,
    // },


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
        path: '/Approver_2/Taxi/view/:id',
        element: <Approver2_TaxiDetail />,
    },
    {
        path: '/Approver_2/Taxi/Invoice/view/:id',
        element: <Approver2_TaxiInvoiceDetail />,
    },

    //Bus
    {
        path: '/Approver_2/Bus',
        element: <Approver2_Bus />,
    },
    {
        path: '/Approver_2/Bus/view/:id',
        element: <Approver2_BusDetail />,
    },
    {
        path: '/Approver_2/Bus/Invoice/view/:id',
        element: <Approver2_BusInvoiceDetail />,
    },

    //Hotel
    {
        path: '/Approver_2/Hotel',
        element: <Approver2_Hotel />,
    },
    {
        path: '/Approver_2/Hotel/view/:id',
        element: <Approver2_HotelDetail />,
    },
    {
        path: '/Approver_2/Hotel/Invoice/view/:id',
        element: <Approver2_HotelInvoiceDetail />,
    },
    //Train
    {
        path: '/Approver_2/Train',
        element: <Approver2_Train />,
    },
    {
        path: '/Approver_2/Train/view/:id',
        element: <Approver2_TrainDetail />,
    },
    {
        path: '/Approver_2/Train/Invoice/view/:id',
        element: <Approver2_TrainInvoiceDetail />,
    },

    //Flight
    {
        path: '/Approver_2/Flight',
        element: <Approver2_Flight />,
    },
    {
        path: '/Approver_2/Flight/view/:id',
        element: <Approver2_FlightDetail />,
    },
    {
        path: '/Approver_2/Flight/Invoice/view/:id',
        element: <Approver2_FlightInvoiceDetail />,
    },
    //MasterBooking
    {
        path: '/Approver_2/UnifiedBooking',
        element: <Approver2_UnifiedBooking />,
    },

    //EMPLOYEE
    //Taxi
    {
        path: '/Employee/Taxi',
        element: <Employee_Taxi />,
    },
    {
        path: '/Employee/Taxi/view/:booking_id',
        element: <Employee_TaxiDetail />,
    },
    {
        path: '/Employee/Taxi/AddTaxiBooking',
        element: <Employee_AddTaxiBooking />,
    },
    //BUS
    {
        path: '/Employee/Bus',
        element: <Employee_Bus />,
    },
    {
        path: '/Employee/Bus/view/:booking_id',
        element: <Employee_BusDetail />,
    },
    {
        path: '/Employee/Bus/AddBusBooking',
        element: <Employee_AddBusBooking />,
    },
    //TRAIN
    {
        path: '/Employee/Train',
        element: <Employee_Train />,
    },
    {
        path: '/Employee/Train/view/:id',
        element: <Employee_TrainDetail />,
    },
    {
        path: '/Employee/Train/AddTrainBooking',
        element: <Employee_AddTrainBooking />,
    },
    //HOTEL
    {
        path: '/Employee/Hotel',
        element: <Employee_Hotel />,
    },
    {
        path: '/Employee/Hotel/view/:id',
        element: <Employee_HotelDetail />,
    },
    {
        path: '/Employee/Hotel/AddHotelBooking',
        element: <Employee_AddHotelBooking />,
    },
    //FLIGHT
    {
        path: '/Employee/Flight',
        element: <Employee_Flight />,
    },
    {
        path: '/Employee/Flight/view/:id',
        element: <Employee_FlightDetail />,
    },
    {
        path: '/Employee/Flight/AddFlightBooking',
        element: <Employee_AddFlightBooking />,
    },
    {
        path: '/Employee/UnifiedBookingForm',
        element: <Employee_AddUnifiedBooking />,
    },
    {
        path: '/Employee/UnifiedBooking',
        element: <Employee_UnifiedBooking />,
    },
    {
        path: '/Employee/unified',
        element: <Unifiedform />,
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
    // {
    //     path: '/crypto',
    //     element: <Crypto />,
    // },
    // {
    //     path: '/apps/todolist',
    //     element: <Todolist />,
    // },
    // {
    //     path: '/apps/notes',
    //     element: <Notes />,
    // },
    // {
    //     path: '/apps/contacts',
    //     element: <Contacts />,
    // },
    // {
    //     path: '/apps/mailbox',
    //     element: <Mailbox />,
    // },
    // {
    //     path: '/apps/invoice/list',
    //     element: <List />,
    // },
    // Apps page
    // {
    //     path: '/apps/chat',
    //     element: <Chat />,
    // },
    // {
    //     path: '/apps/scrumboard',
    //     element: <Scrumboard />,
    // },
    // {
    //     path: '/apps/calendar',
    //     element: <Calendar />,
    // },
    // preview page
    // {
    //     path: '/apps/invoice/preview',
    //     element: <Preview />,
    // },
    // {
    //     path: '/apps/invoice/add',
    //     element: <Add />,
    // },
    // {
    //     path: '/apps/invoice/edit',
    //     element: <Edit />,
    // },
    // components page
    // {
    //     path: '/components/tabs',
    //     element: <Tabs />,
    // },
    // {
    //     path: '/components/accordions',
    //     element: <Accordians />,
    // },
    // {
    //     path: '/components/modals',
    //     element: <Modals />,
    // },
    // {
    //     path: '/components/cards',
    //     element: <Cards />,
    // },
    // {
    //     path: '/components/carousel',
    //     element: <Carousel />,
    // },
    // {
    //     path: '/components/countdown',
    //     element: <Countdown />,
    // },
    // {
    //     path: '/components/counter',
    //     element: <Counter />,
    // },
    // {
    //     path: '/components/sweetalert',
    //     element: <SweetAlert />,
    // },
    // {
    //     path: '/components/timeline',
    //     element: <Timeline />,
    // },
    // {
    //     path: '/components/notifications',
    //     element: <Notification />,
    // },
    // {
    //     path: '/components/media-object',
    //     element: <MediaObject />,
    // },
    // {
    //     path: '/components/list-group',
    //     element: <ListGroup />,
    // },
    // {
    //     path: '/components/pricing-table',
    //     element: <PricingTable />,
    // },
    // {
    //     path: '/components/lightbox',
    //     element: <LightBox />,
    // },
    // elements page
    // {
    //     path: '/elements/alerts',
    //     element: <Alerts />,
    // },
    // {
    //     path: '/elements/avatar',
    //     element: <Avatar />,
    // },
    // {
    //     path: '/elements/badges',
    //     element: <Badges />,
    // },
    // {
    //     path: '/elements/breadcrumbs',
    //     element: <Breadcrumbs />,
    // },
    // {
    //     path: '/elements/buttons',
    //     element: <Buttons />,
    // },
    // {
    //     path: '/elements/buttons-group',
    //     element: <Buttongroups />,
    // },
    // {
    //     path: '/elements/color-library',
    //     element: <Colorlibrary />,
    // },
    // {
    //     path: '/elements/dropdown',
    //     element: <DropdownPage />,
    // },
    // {
    //     path: '/elements/infobox',
    //     element: <Infobox />,
    // },
    // {
    //     path: '/elements/jumbotron',
    //     element: <Jumbotron />,
    // },
    // {
    //     path: '/elements/loader',
    //     element: <Loader />,
    // },
    // {
    //     path: '/elements/pagination',
    //     element: <Pagination />,
    // },
    // {
    //     path: '/elements/popovers',
    //     element: <Popovers />,
    // },
    // {
    //     path: '/elements/progress-bar',
    //     element: <Progressbar />,
    // },
    // {
    //     path: '/elements/search',
    //     element: <Search />,
    // },
    // {
    //     path: '/elements/tooltips',
    //     element: <Tooltip />,
    // },
    // {
    //     path: '/elements/treeview',
    //     element: <Treeview />,
    // },
    // {
    //     path: '/elements/typography',
    //     element: <Typography />,
    // },

    // charts page
    // {
    //     path: '/charts',
    //     element: <Charts />,
    // },
    // widgets page
    // {
    //     path: '/widgets',
    //     element: <Widgets />,
    // },
    //  font-icons page
    // {
    //     path: '/font-icons',
    //     element: <FontIcons />,
    // },
    //  Drag And Drop page
    // {
    //     path: '/dragndrop',
    //     element: <DragAndDrop />,
    // },
    //  Tables page
    // {
    //     path: '/tables',
    //     element: <Tables />,
    // },
    // Data Tables
    // {
    //     path: '/datatables/basic',
    //     element: <Basic />,
    // },
    // {
    //     path: '/datatables/advanced',
    //     element: <Advanced />,
    // },
    // {
    //     path: '/datatables/skin',
    //     element: <Skin />,
    // },
    // {
    //     path: '/datatables/order-sorting',
    //     element: <OrderSorting />,
    // },
    // {
    //     path: '/datatables/multi-column',
    //     element: <MultiColumn />,
    // },
    // {
    //     path: '/datatables/multiple-tables',
    //     element: <MultipleTables />,
    // },
    // {
    //     path: '/datatables/alt-pagination',
    //     element: <AltPagination />,
    // },
    // {
    //     path: '/datatables/checkbox',
    //     element: <Checkbox />,
    // },
    // {
    //     path: '/datatables/range-search',
    //     element: <RangeSearch />,
    // },
    // {
    //     path: '/datatables/export',
    //     element: <Export />,
    // },
    // {
    //     path: '/datatables/column-chooser',
    //     element: <ColumnChooser />,
    // },
    // Users page
    {
        path: '/users/profile',
        element: <Profile />,
    },
    {
        path: '/Forgot',
        element: <Forgot />,
        layout: 'blank',
    },

    // pages
    // {
    //     path: '/pages/knowledge-base',
    //     element: <KnowledgeBase />,
    // },
    // {
    //     path: '/pages/contact-us-boxed',
    //     element: <ContactUsBoxed />,
    //     layout: 'blank',
    // },
    // {
    //     path: '/pages/contact-us-cover',
    //     element: <ContactUsCover />,
    //     layout: 'blank',
    // },
    // {
    //     path: '/pages/faq',
    //     element: <Faq />,
    // },
    // {
    //     path: '/pages/coming-soon-boxed',
    //     element: <ComingSoonBoxed />,
    //     layout: 'blank',
    // },
    // {
    //     path: '/pages/coming-soon-cover',
    //     element: <ComingSoonCover />,
    //     layout: 'blank',
    // },
    // {
    //     path: '/pages/error404',
    //     element: <ERROR404 />,
    //     layout: 'blank',
    // },
    // {
    //     path: '/pages/error500',
    //     element: <ERROR500 />,
    //     layout: 'blank',
    // },
    // {
    //     path: '/pages/error503',
    //     element: <ERROR503 />,
    //     layout: 'blank',
    // },
    // {
    //     path: '/Maintenence',
    //     element: <Maintenence />,
    //     layout: 'blank',
    // },
    //Authentication
    // {
    //     path: '/auth/boxed-signin',
    //     element: <LoginBoxed />,
    //     layout: 'blank',
    // },
    // {
    //     path: '/auth/boxed-signup',
    //     element: <RegisterBoxed />,
    //     layout: 'blank',
    // },
    // {
    //     path: '/auth/boxed-lockscreen',
    //     element: <UnlockBoxed />,
    //     layout: 'blank',
    // },
    // {
    //     path: '/auth/boxed-password-reset',
    //     element: <RecoverIdBoxed />,
    //     layout: 'blank',
    // },
    // {
    //     path: '/auth/cover-login',
    //     element: <LoginCover />,
    //     layout: 'blank',
    // },
    // {
    //     path: '/auth/cover-register',
    //     element: <RegisterCover />,
    //     layout: 'blank',
    // },
    // {
    //     path: '/auth/cover-lockscreen',
    //     element: <UnlockCover />,
    //     layout: 'blank',
    // },
    // {
    //     path: '/auth/cover-password-reset',
    //     element: <RecoverIdCover />,
    //     layout: 'blank',
    // },
    //forms page
    // {
    //     path: '/forms/basic',
    //     element: <FormBasic />,
    // },
    // {
    //     path: '/forms/input-group',
    //     element: <FormInputGroup />,
    // },
    // {
    //     path: '/forms/layouts',
    //     element: <FormLayouts />,
    // },
    // {
    //     path: '/forms/validation',
    //     element: <Validation />,
    // },
    // {
    //     path: '/forms/input-mask',
    //     element: <InputMask />,
    // },
    // {
    //     path: '/forms/select2',
    //     element: <Select2 />,
    // },
    // {
    //     path: '/forms/touchspin',
    //     element: <Touchspin />,
    // },
    // {
    //     path: '/forms/checkbox-radio',
    //     element: <CheckBoxRadio />,
    // },
    // {
    //     path: '/forms/switches',
    //     element: <Switches />,
    // },
    // {
    //     path: '/forms/wizards',
    //     element: <Wizards />,
    // },
    // {
    //     path: '/forms/file-upload',
    //     element: <FileUploadPreview />,
    // },
    // {
    //     path: '/forms/quill-editor',
    //     element: <QuillEditor />,
    // },
    // {
    //     path: '/forms/markdown-editor',
    //     element: <MarkDownEditor />,
    // },
    // {
    //     path: '/forms/date-picker',
    //     element: <DateRangePicker />,
    // },
    // {
    //     path: '/forms/clipboard',
    //     element: <Clipboard />,
    // },
    // {
    //     path: '/about',
    //     element: <About />,
    //     layout: 'blank',
    // },
    {
        path: '*',
        element: <Error />,
        layout: 'blank',
    },
];

export { routes };