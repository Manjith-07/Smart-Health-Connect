import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AdminHomeScreen from '../../screens/admin/AdminHomeScreen';
import DoctorVerificationList from '../../screens/admin/DoctorVerificationList';
import WorkerVerificationList from '../../screens/admin/WorkerVerificationList';
import DoctorApplicationDetailsScreen from '../../screens/admin/DoctorApplicationDetailsScreen';
import WorkerApplicationDetailsScreen from '../../screens/admin/WorkerApplicationDetailsScreen';

const Stack = createNativeStackNavigator();

const HomeStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="HomeScreen" component={AdminHomeScreen} />
            <Stack.Screen name="DoctorVerificationList" component={DoctorVerificationList} />
            <Stack.Screen name="WorkerVerificationList" component={WorkerVerificationList} />
            <Stack.Screen name="WorkerApplicationDetailsScreen" component={WorkerApplicationDetailsScreen} />
            <Stack.Screen name="DoctorApplicationDetailsScreen" component={DoctorApplicationDetailsScreen} />
        </Stack.Navigator>
    );
};

export default HomeStack;
