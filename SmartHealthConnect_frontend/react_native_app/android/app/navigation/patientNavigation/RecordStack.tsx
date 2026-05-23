import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MyDocumentsScreen from '../../screens/patient/records/MyDocumentsScreen';
import HealthAnalyticsScreen from '../../screens/patient/records/HealthAnalyticsScreen';
import PrescriptionDetailScreen from '../../screens/patient/records/PrescriptionDetailScreen';
import BookAppointmentScreen from '../../screens/patient/BookAppointmentScreen';
import ConsultAgainScreen from '../../screens/patient/records/ConsultAgainScreen';
import UploadDocumentScreen from '../../screens/patient/records/UploadDocumentScreen';
import DocumentViewerScreen from '../../screens/patient/records/DocumentViewerScreen';

const Stack = createNativeStackNavigator();

const RecordStack = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="MyDocumentsScreen" component={MyDocumentsScreen} />
            <Stack.Screen name="HealthAnalyticsScreen" component={HealthAnalyticsScreen} />
            <Stack.Screen name="PrescriptionDetailScreen" component={PrescriptionDetailScreen} />
            <Stack.Screen name="BookAppointmentScreen" component={BookAppointmentScreen} />
            <Stack.Screen name="UploadDocumentScreen" component={UploadDocumentScreen} />
            <Stack.Screen name="ConsultAgainScreen" component={ConsultAgainScreen} />
            <Stack.Screen name="DocumentViewerScreen" component={DocumentViewerScreen} />
        </Stack.Navigator>
    );
};

export default RecordStack;