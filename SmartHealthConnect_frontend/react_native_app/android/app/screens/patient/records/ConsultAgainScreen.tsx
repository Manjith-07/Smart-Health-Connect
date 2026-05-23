// screens/appointments/ConsultAgainScreen.tsx
import React, { useState, useMemo, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, ActivityIndicator, Image, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Calendar, DateData } from 'react-native-calendars';
import DropDownPicker from 'react-native-dropdown-picker';
import { BASE_URL } from '../../../api/apiconfig';
import { getCurrentAccessToken } from '../../../utils/refreshWrapper';
import { AvailabilityResponse, confirmAppointmentService, getAvailableTimeSlotsService } from '../../../services/patientService';
import { format, parse } from 'date-fns';

// --- Type Definitions ---
interface DoctorProfile {
    id: string;
    name: string;
    specialization: string;
    photoRef?: string;
}

interface PickerItem {
    label: string;
    value: string;
}

type RootStackParamList = {
    ConsultAgain: { doctor: DoctorProfile };
};

type Props = NativeStackScreenProps<RootStackParamList, 'ConsultAgain'>;

// --- MOCK DATA ---
const mockDoctor: DoctorProfile = {
    id: 'doc-123',
    name: 'Dr. Evelyn Reed',
    specialization: 'Cardiologist',
    photoRef: 'some-ref-id' // Added for image display
};

// --- STATIC ITEMS FOR THE NEW DROPDOWN ---
const appointmentTypeItems: PickerItem[] = [
    { label: 'In-Person Visit', value: 'inperson' },
    { label: 'Teleconsultation', value: 'teleconsultation' },
];

// --- Reusable Sub-components ---
const DoctorCard: React.FC<{ doctor: DoctorProfile, token: string | null }> = ({ doctor, token }) => (
    <View style={styles.doctorCard}>
        {doctor.photoRef && token ? (
            <Image 
                source={{ uri: `${BASE_URL}/common/get_image/${doctor.photoRef}`, 
                headers: { Authorization: `Bearer ${token}` } }} 
                style={styles.avatar} 
            />
        ) : (
            <View style={styles.avatar}>
                <Icon name="doctor" size={30} color="#E5E7EB" />
            </View>
        )}
        <View>
            <Text style={styles.doctorName}>Dr. {doctor.name}</Text>
            <Text style={styles.doctorSpec}>{doctor.specialization}</Text>
        </View>
    </View>
);

// --- Main Screen Component ---
const ConsultAgainScreen: React.FC<Props> = ({ route, navigation }) => {
    const { doctor } = route.params;
    console.log(doctor);
    const token = getCurrentAccessToken();

    if (!token) {
        Alert.alert("Error", "Missing authentication token.");
        navigation.goBack();
        return null;
    }
    
    // --- STATE MANAGEMENT ---
    const [appointmentType, setAppointmentType] = useState<string | null>(null);
    const [isTypePickerOpen, setTypePickerOpen] = useState(false);

    const [selectedDate, setSelectedDate] = useState<string>('');
    const [isLoadingTimes, setIsLoadingTimes] = useState<boolean>(false);
    const [availabilityData, setAvailabilityData] = useState<AvailabilityResponse | null>(null);
    
    const [isStartPickerOpen, setStartPickerOpen] = useState(false);
    const [selectedStartTime, setSelectedStartTime] = useState<string | null>(null);
    const [startTimeItems, setStartTimeItems] = useState<PickerItem[]>([]);
    
    const [isEndPickerOpen, setEndPickerOpen] = useState(false);
    const [selectedEndTime, setSelectedEndTime] = useState<string | null>(null);
    const [endTimeItems, setEndTimeItems] = useState<PickerItem[]>([]);

    // Effect to fetch availability
    useEffect(() => {
        // Fetch only if both date and type are selected
        if (selectedDate && appointmentType) {
          const fetchAvailability = async () => {
            setIsLoadingTimes(true);
            setAvailabilityData(null);
            try {
              const data = await getAvailableTimeSlotsService(navigation, doctor.id, selectedDate);
              setAvailabilityData(data);
              
              if (data && data.availability) {
                const formattedStartTimes = data.availability.map(block => ({
                  label: format(parse(block.startTime, 'HH:mm:ss', new Date()), 'h:mm a'),
                  value: block.startTime,
                }));
                setStartTimeItems(formattedStartTimes);
              }
            } catch (error) {
              Alert.alert("Error", "Could not fetch available time slots.");
            } finally {
              setIsLoadingTimes(false);
            }
          };
          fetchAvailability();
        }
      }, [selectedDate, appointmentType, doctor.id, navigation]);

      // Effect to populate End Times when Start Time changes
      useEffect(() => {
          if (selectedStartTime && availabilityData) {
            const selectedBlock = availabilityData.availability.find(
              block => block.startTime === selectedStartTime
            );
            if (selectedBlock) {
              const formattedEndTimes = selectedBlock.possibleEndTimes.map(et => ({
                label: format(parse(et, 'HH:mm:ss', new Date()), 'h:mm a'),
                value: et,
              }));
              setEndTimeItems(formattedEndTimes);
            }
          } else {
            setEndTimeItems([]);
          }
          setSelectedEndTime(null);
        }, [selectedStartTime, availabilityData]);

    const onDayPress = (day: DateData) => {
        setSelectedDate(day.dateString);
        setSelectedStartTime(null);
        setSelectedEndTime(null);
    };
    
    const resetDateAndTime = () => {
        setSelectedDate('');
        setSelectedStartTime(null);
        setSelectedEndTime(null);
    };

    const handleConfirmBooking = async () => {
        if (!doctor.id || !selectedDate || !selectedStartTime || !selectedEndTime || !appointmentType) {
              Alert.alert("Incomplete", "Please select a doctor, date, start time, end time, and appointment type.");
              return;
            }
            try {
              await confirmAppointmentService(navigation, selectedDate, doctor.id, selectedStartTime, selectedEndTime, appointmentType);
              Alert.alert("Success!", "Your appointment has been booked successfully.", [
                { text: "OK", onPress: () => navigation.goBack() }
              ]);
            } catch (error) {
              Alert.alert("Booking Failed", "Could not complete the booking.");
            }
    };

    const markedDates = useMemo(() => {
        if (!selectedDate) return {};
        return { [selectedDate]: { selected: true, selectedColor: '#5E5CE6' } };
    }, [selectedDate]);

    const isBookingDisabled = !selectedDate || !appointmentType || !selectedStartTime || !selectedEndTime || !appointmentType;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.headerButton}>
                    <Icon name="arrow-left" size={24} color="#F9FAFB" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Book Follow-up</Text>
                <View style={{ width: 40 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContainer} nestedScrollEnabled={true}>
                <DoctorCard doctor={doctor} token={token} />

                {/* --- NEW: APPOINTMENT TYPE DROPDOWN --- */}
                <Text style={styles.sectionTitle}>Select Appointment Type</Text>
                <View style={{ zIndex: 3000 }}>
                    <DropDownPicker
                        open={isTypePickerOpen}
                        value={appointmentType}
                        items={appointmentTypeItems}
                        setOpen={setTypePickerOpen}
                        setValue={(value) => {
                            setAppointmentType(value);
                            resetDateAndTime(); // Reset date/time if type changes
                        }}
                        onOpen={() => { setStartPickerOpen(false); setEndPickerOpen(false); }}
                        placeholder="Select type"
                        theme="DARK"
                        style={styles.pickerStyle}
                        dropDownContainerStyle={styles.dropDownContainerStyle}
                    />
                </View>

                {/* Date and Time sections are now conditional on appointmentType */}
                {appointmentType && (
                    <>
                        <Text style={styles.sectionTitle}>Select a Date</Text>
                        <View style={styles.calendarContainer}>
                            <Calendar onDayPress={onDayPress} markedDates={markedDates} minDate={new Date().toISOString().split('T')[0]} theme={calendarDarkTheme} />
                        </View>

                        {selectedDate && (
                            <View>
                                <Text style={styles.sectionTitle}>Select a Time</Text>
                                {isLoadingTimes ? (
                                    <View style={styles.loadingContainer}>
                                        <ActivityIndicator color="#FFFFFF" />
                                        <Text style={styles.loadingText}>Fetching available times...</Text>
                                    </View>
                                ) : (
                                    <View style={styles.pickerRow}>
                                        <DropDownPicker
                                            open={isStartPickerOpen}
                                            value={selectedStartTime}
                                            items={startTimeItems}
                                            setOpen={setStartPickerOpen}
                                            setValue={setSelectedStartTime}
                                            onOpen={() => { setTypePickerOpen(false); setEndPickerOpen(false); }}
                                            placeholder="Start Time"
                                            theme="DARK"
                                            style={styles.pickerStyle}
                                            dropDownContainerStyle={styles.dropDownContainerStyle}
                                            listMode="SCROLLVIEW"
                                            zIndex={2000}
                                        />
                                        <DropDownPicker
                                            open={isEndPickerOpen}
                                            value={selectedEndTime}
                                            items={endTimeItems}
                                            setOpen={setEndPickerOpen}
                                            setValue={setSelectedEndTime}
                                            onOpen={() => { setTypePickerOpen(false); setStartPickerOpen(false); }}
                                            placeholder="End Time"
                                            disabled={!selectedStartTime}
                                            theme="DARK"
                                            style={styles.pickerStyle}
                                            dropDownContainerStyle={styles.dropDownContainerStyle}
                                            listMode="SCROLLVIEW"
                                            zIndex={1000}
                                        />
                                    </View>
                                )}
                            </View>
                        )}
                    </>
                )}
            </ScrollView>
            
            <View style={styles.footer}>
                <TouchableOpacity 
                    style={[styles.actionButton, isBookingDisabled && styles.actionButtonDisabled]} 
                    onPress={handleConfirmBooking}
                    disabled={isBookingDisabled}
                >
                    <Text style={styles.actionButtonText}>Confirm Appointment</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

// --- Calendar Theme and Styles ---
const calendarDarkTheme = {
    backgroundColor: '#1F2937', calendarBackground: '#1F2937', textSectionTitleColor: '#9CA3AF',
    selectedDayBackgroundColor: '#5E5CE6', selectedDayTextColor: '#FFFFFF', todayTextColor: '#82E9AB',
    dayTextColor: '#D1D5DB', textDisabledColor: '#4B5563', dotColor: '#5E5CE6',
    selectedDotColor: '#FFFFFF', arrowColor: '#5E5CE6', monthTextColor: '#F9FAFB', textDayFontWeight: '300',
    textMonthFontWeight: 'bold', textDayHeaderFontWeight: '300', textDayFontSize: 16,
    textMonthFontSize: 18, textDayHeaderFontSize: 14,
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#111827' },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, paddingHorizontal: 16 },
    headerButton: { padding: 4 },
    headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#F9FAFB' },
    scrollContainer: { padding: 16, paddingBottom: 100 },
    doctorCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1F2937', padding: 16, borderRadius: 16, marginBottom: 24, borderWidth: 1, borderColor: '#374151' },
    avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#374151', justifyContent: 'center', alignItems: 'center', marginRight: 16 },
    doctorName: { fontSize: 18, fontWeight: 'bold', color: '#F9FAFB' },
    doctorSpec: { fontSize: 14, color: '#FFFFFF', marginTop: 4 },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#E5E7EB', marginBottom: 12, marginTop: 10 },
    calendarContainer: { backgroundColor: '#1F2937', borderRadius: 16, borderWidth: 1, borderColor: '#374151', marginBottom: 24, overflow: 'hidden' },
    loadingContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', height: 60 },
    loadingText: { color: '#9CA3AF', marginLeft: 10 },
    pickerRow: { marginBottom: 10 },
    pickerStyle: { backgroundColor: '#374151', borderColor: '#4B5563', marginBottom: 15 },
    dropDownContainerStyle: { backgroundColor: '#374151', borderColor: '#4B5563' },
    footer: { padding: 16, borderTopWidth: 1, borderTopColor: '#374151' },
    actionButton: { backgroundColor: '#5E5CE6', padding: 16, borderRadius: 12, alignItems: 'center' },
    actionButtonDisabled: { backgroundColor: '#4B5563' },
    actionButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});

export default ConsultAgainScreen;