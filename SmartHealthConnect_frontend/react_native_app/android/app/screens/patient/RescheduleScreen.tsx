import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  StatusBar,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Calendar, DateData } from 'react-native-calendars';
import DropDownPicker from 'react-native-dropdown-picker';
import { format, parse, parseISO } from 'date-fns';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Import services and types
import { 
  getAppointmentDetailsForRescheduleService,
  getAvailableTimeSlots,
  rescheduleAppointmentService,
  AvailabilityResponse
} from '../../services/patientService';

const RescheduleScreen: React.FC<{ route: any, navigation: any }> = ({ route, navigation }) => {
  const { appointmentId } = route.params;

  // State for the original appointment details
  const [currentAppointment, setCurrentAppointment] = useState<any>(null);

  // State for the new selection
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [startTime, setStartTime] = useState<string | null>(null);
  const [endTime, setEndTime] = useState<string | null>(null);

  // State for data and dropdowns
  const [availabilityData, setAvailabilityData] = useState<AvailabilityResponse | null>(null);
  const [possibleEndTimes, setPossibleEndTimes] = useState<{ label: string, value: string }[]>([]);
  const [startTimeOpen, setStartTimeOpen] = useState(false);
  const [endTimeOpen, setEndTimeOpen] = useState(false);

  // Loading states
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Fetch initial appointment details
  useEffect(() => {
    const fetchCurrentAppointment = async () => {
      if (!appointmentId) {
        Alert.alert("Error", "Missing required information.");
        navigation.goBack();
        return;
      }
      try {
        const data = await getAppointmentDetailsForRescheduleService(navigation, appointmentId);
        setCurrentAppointment(data);
        
        const currentDateTime = parseISO(data.currentDate);
        const currentDateStr = format(currentDateTime, 'yyyy-MM-dd');
        const currentTimeStr = format(currentDateTime, 'HH:mm:ss');
        
        setSelectedDate(currentDateStr);
        setStartTime(currentTimeStr);

      } catch (error) {
        Alert.alert("Error", "Could not load appointment details.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchCurrentAppointment();
  }, [appointmentId]);

  // Fetch new availability when the date changes
  useEffect(() => {
    if (currentAppointment && selectedDate) {
      const fetchAvailability = async () => {
        setIsLoadingSlots(true);
        const originalDateStr = currentAppointment ? format(parseISO(currentAppointment.currentDate), 'yyyy-MM-dd') : '';
        if (selectedDate !== originalDateStr) {
            setStartTime(null);
            setEndTime(null);
        }
        try {
          const data = await getAvailableTimeSlots(currentAppointment.doctorId, selectedDate);
          setAvailabilityData(data);
        } catch (error) {
          Alert.alert("Error", "Could not fetch available slots for the selected date.");
        } finally {
          setIsLoadingSlots(false);
        }
      };
      fetchAvailability();
    }
  }, [selectedDate, currentAppointment]);
  
  // Update end time dropdown when start time is selected
  useEffect(() => {
    if (startTime && availabilityData) {
        const selectedBlock = availabilityData.availability.find(b => b.startTime === startTime);
        if (selectedBlock) {
            setPossibleEndTimes(selectedBlock.possibleEndTimes.map(et => ({
                label: format(parse(et, 'HH:mm:ss', new Date()), 'h:mm a'),
                value: et,
            })));
        }
    } else {
        setPossibleEndTimes([]);
    }
    // Don't reset end time if the start time is the original appointment's time
    const originalTimeStr = currentAppointment ? format(parseISO(currentAppointment.currentDate), 'HH:mm:ss') : '';
    if (startTime !== originalTimeStr) {
        setEndTime(null);
    }
  }, [startTime, availabilityData]);

  const handleDayPress = (day: DateData) => setSelectedDate(day.dateString);

  const handleSubmitReschedule = async () => {
    if (!startTime || !endTime) {
      Alert.alert("Incomplete", "Please select a new start and end time.");
      return;
    }
    setIsSubmitting(true);
    try {
      await rescheduleAppointmentService(navigation, appointmentId, selectedDate, startTime, endTime);
      Alert.alert("Success!", "Your appointment has been rescheduled.", [
        { text: "OK", onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert("Failed", "Could not reschedule the appointment.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return <View style={styles.centerContainer}><ActivityIndicator size="large" color="#FFFFFF" /></View>;
  }

  return (
    <LinearGradient colors={['#1C1E26', '#2A2D3A']} style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="light-content" />
        <ScrollView contentContainerStyle={styles.scrollContainer} nestedScrollEnabled={true}>
          <Text style={styles.headerTitle}>Reschedule Appointment</Text>
          
          {currentAppointment && (
            <View style={styles.currentApptCard}>
              <Text style={styles.cardTitle}>CURRENT BOOKING DETAILS</Text>
              <Text style={styles.doctorName}>{currentAppointment.doctorName}</Text>
              
              <View style={styles.timeRow}>
                <Icon name="calendar" size={20} color="#82E9AB" />
                <Text style={styles.timeText}>
                  {format(parseISO(currentAppointment.currentDate), "EEEE, MMMM d")}
                </Text>
              </View>
              <View style={styles.timeRow}>
                <Icon name="clock-time-four-outline" size={20} color="#82E9AB" />
                <Text style={styles.timeText}>
                  {format(parseISO(currentAppointment.currentDate), "h:mm a")}  -
                </Text>
                <Text style={styles.timeText}>
                  {format(parseISO(currentAppointment.endDate), "h:mm a")}
                </Text>
              </View>
            </View>
          )}

          <Text style={styles.stepTitle}>Step 1: Select a New Date</Text>
          <Calendar
            onDayPress={handleDayPress}
            markedDates={{ [selectedDate]: { selected: true, selectedColor: '#5E5CE6', disableTouchEvent: true } }}
            minDate={new Date().toISOString().split('T')[0]}
            theme={calendarTheme}
            style={{ borderRadius: 15 }}
          />
          
          {isLoadingSlots && <ActivityIndicator style={{ marginVertical: 20 }} color="#FFFFFF" />}
          {availabilityData && !isLoadingSlots && (
            <>
              <Text style={styles.stepTitle}>Step 2: Select New Start & End Time</Text>
              <DropDownPicker
                open={startTimeOpen}
                value={startTime}
                items={availabilityData.availability.map(block => ({
                  label: format(parse(block.startTime, 'HH:mm:ss', new Date()), 'h:mm a'),
                  value: block.startTime,
                }))}
                setOpen={setStartTimeOpen}
                setValue={setStartTime}
                placeholder="Select a new start time..."
                style={styles.dropdown}
                placeholderStyle={styles.placeholderStyle}
                dropDownContainerStyle={styles.dropdownContainer}
                textStyle={styles.textStyle}
                arrowIconStyle={styles.arrowIcon}
                tickIconStyle={styles.tickIcon}
                zIndex={2000}
              />
              {startTime && (
                <DropDownPicker
                  open={endTimeOpen}
                  value={endTime}
                  items={possibleEndTimes}
                  setOpen={setEndTimeOpen}
                  setValue={setEndTime}
                  placeholder="Select an end time..."
                  style={styles.dropdown}
                  placeholderStyle={styles.placeholderStyle}
                  dropDownContainerStyle={styles.dropdownContainer}
                  textStyle={styles.textStyle}
                  arrowIconStyle={styles.arrowIcon}
                  tickIconStyle={styles.tickIcon}
                  zIndex={1000}
                />
              )}
            </>
          )}

          <TouchableOpacity 
            style={[styles.confirmButton, (!startTime || !endTime || isSubmitting) && styles.disabledButton]} 
            onPress={handleSubmitReschedule}
            disabled={!startTime || !endTime || isSubmitting}
          >
            <Text style={styles.confirmButtonText}>
              {isSubmitting ? 'SAVING...' : 'Confirm Reschedule'}
            </Text>
          </TouchableOpacity>

        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const calendarTheme = {
  backgroundColor: '#2A2D3A',
  calendarBackground: '#2A2D3A',
  textSectionTitleColor: '#AEAEB2',
  selectedDayBackgroundColor: '#5E5CE6',
  selectedDayTextColor: '#FFFFFF',
  todayTextColor: '#82E9AB',
  dayTextColor: '#FFFFFF',
  textDisabledColor: '#606060',
  dotColor: '#5E5CE6',
  selectedDotColor: '#FFFFFF',
  arrowColor: '#5E5CE6',
  monthTextColor: '#FFFFFF',
  indicatorColor: '#5E5CE6',
  textDayFontWeight: '300',
  textMonthFontWeight: 'bold',
  textDayHeaderFontWeight: '500',
  textDayFontSize: 16,
  textMonthFontSize: 18,
  textDayHeaderFontSize: 14,
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1C1E26' },
  scrollContainer: { padding: 20, paddingBottom: 40 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#FFFFFF', textAlign: 'center', marginBottom: 24 },
  stepTitle: { fontSize: 18, fontWeight: '600', color: 'rgba(255, 255, 255, 0.9)', marginTop: 24, marginBottom: 16 },
  currentApptCard: {
    backgroundColor: 'rgba(94, 92, 230, 0.15)',
    borderRadius: 15,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(94, 92, 230, 0.5)',
  },
  cardTitle: { fontSize: 14, fontWeight: 'bold', color: 'rgba(255, 255, 255, 0.6)', marginBottom: 12, letterSpacing: 1 },
  doctorName: { fontSize: 20, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 10 },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  timeText: {
    fontSize: 16,
    color: '#82E9AB',
    marginLeft: 10,
    fontWeight: '500',
  },
  dropdown: {
    backgroundColor: '#3A3D4B',
    borderColor: 'rgba(255, 255, 255, 0.2)',
    marginBottom: 16,
    borderRadius: 15,
    height: 55,
  },
  placeholderStyle: {
    color: "rgba(255, 255, 255, 0.6)",
    fontSize: 16,
  },
  textStyle: {
    color: "#FFFFFF",
    fontSize: 16,
  },
  dropdownContainer: {
    backgroundColor: '#3A3D4B',
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  arrowIcon: {
    tintColor: 'rgba(255, 255, 255, 0.7)',
  },
  tickIcon: {
    tintColor: '#5E5CE6',
  },
  confirmButton: {
    backgroundColor: '#5E5CE6',
    borderRadius: 15,
    height: 55,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  disabledButton: { backgroundColor: '#4a4e5a' },
  confirmButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});

export default RescheduleScreen;