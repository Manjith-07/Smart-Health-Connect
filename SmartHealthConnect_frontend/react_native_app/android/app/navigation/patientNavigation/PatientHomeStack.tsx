import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../../screens/patient/HomeScreen';
import NextAppointmentCard from '../../components/patientHome/NextAppointmentCard';
import ProfilePreview from '../../components/patientHome/ProfilePreview';
import BookAppointmentScreen from '../../screens/patient/BookAppointmentScreen';
import VideoCallScreen from '../../screens/videocall/VideoCallScreen';
import DoctorResultsScreen from '../../screens/patient/DoctorResultsScreen';
import ConsultAgainScreen from '../../screens/patient/records/ConsultAgainScreen';
import VisitDetailsScreen from '../../screens/patient/more/requestHealthWorker/VisitDetailsScreen';
import VisitConfirmationScreen from '../../screens/patient/more/requestHealthWorker/VisitConfirmationScreen';
import PatientTabNavigator from './PatientTabNavigator';
import ProfileScreen from '../../screens/patient/ProfileScreen';

const Stack = createNativeStackNavigator();

const PatientHomeStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="HomeScreen" component={HomeScreen} />
            <Stack.Screen name="NextAppointmentCard" component={NextAppointmentCard} />
            <Stack.Screen name="ProfilePreviewCard" component={ProfilePreview} />
            <Stack.Screen name="BookAppointmentScreen" component={BookAppointmentScreen} />
            <Stack.Screen name="DoctorResultsScreen" component={DoctorResultsScreen} />
            <Stack.Screen name="ConsultAgainScreen" component={ConsultAgainScreen} />
            <Stack.Screen name="VideoCallScreen" component={VideoCallScreen} />
            <Stack.Screen name="VisitDetailsScreen" component={VisitDetailsScreen} />
            <Stack.Screen name="VisitConfirmationScreen" component={VisitConfirmationScreen} />
            <Stack.Screen name="PatientTabNavigator" component={PatientTabNavigator} />
            <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
        </Stack.Navigator>
    );
};

export default PatientHomeStack;
