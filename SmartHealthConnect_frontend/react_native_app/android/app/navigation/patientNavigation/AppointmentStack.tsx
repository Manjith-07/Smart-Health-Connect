import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppointmentsScreen from '../../screens/patient/AppointmentsScreen';
import UpcomingAppointmentsScreen from '../../screens/patient/UpcomingAppointmentsScreen';
import PastAppointmentsScreen from '../../screens/patient/PastAppointmentsScreen';
import BookAppointmentScreen from '../../screens/patient/BookAppointmentScreen';
import RescheduleScreen from '../../screens/patient/RescheduleScreen';
import VideoCallScreen from '../../screens/videocall/VideoCallScreen';
import DoctorResultsScreen from '../../screens/patient/DoctorResultsScreen';
import ConsultAgainScreen from '../../screens/patient/records/ConsultAgainScreen';

const Stack = createNativeStackNavigator();

const AppointmentStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="AppointmentsScreen" component={AppointmentsScreen} />
            <Stack.Screen name="UpcomingAppointmentsScreen" component={UpcomingAppointmentsScreen} />
            <Stack.Screen name="PastAppointmentsScreen" component={PastAppointmentsScreen} />
            <Stack.Screen name="BookAppointmentScreen" component={BookAppointmentScreen} />
            <Stack.Screen name="DoctorResultsScreen" component={DoctorResultsScreen} />
            <Stack.Screen name="ConsultAgainScreen" component={ConsultAgainScreen} />
            <Stack.Screen name="RescheduleScreen" component={RescheduleScreen} />
            <Stack.Screen name="VideoCallScreen" component={VideoCallScreen} />
        </Stack.Navigator>
    );
};

export default AppointmentStack;
