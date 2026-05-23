import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { NavigationProp } from '@react-navigation/native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

interface SupportScreenProps {
  navigation: NavigationProp<any>;
}

const SupportScreen: React.FC<SupportScreenProps> = ({ navigation }) => {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const supportCategories = [
    {
      id: 'technical',
      title: 'Technical Issues',
      description: 'App problems, login issues, bugs',
      icon: 'bug'
    },
    {
      id: 'appointment',
      title: 'Appointment System',
      description: 'Booking, scheduling, cancellations',
      icon: 'calendar'
    },
    {
      id: 'patient',
      title: 'Patient Management',
      description: 'Patient records, prescriptions',
      icon: 'account-group'
    },
    {
      id: 'billing',
      title: 'Billing & Payments',
      description: 'Invoices, payment issues',
      icon: 'credit-card'
    },
    {
      id: 'general',
      title: 'General Inquiry',
      description: 'Other questions and concerns',
      icon: 'help-circle'
    }
  ];

  const contactMethods = [
    {
      id: 'email',
      title: 'Email Support',
      subtitle: 'support@smarthealthconnect.com',
      icon: 'email',
      color: '#3B82F6'
    },
    {
      id: 'phone',
      title: 'Phone Support',
      subtitle: '+1 (555) 123-4567',
      icon: 'phone',
      color: '#10B981'
    },
    {
      id: 'chat',
      title: 'Live Chat',
      subtitle: 'Available 24/7',
      icon: 'chat',
      color: '#8B5CF6'
    }
  ];

  const handleSubmitTicket = () => {
    if (!selectedCategory || !subject || !message) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    Alert.alert(
      'Ticket Submitted',
      'Your support ticket has been submitted. We will get back to you within 24 hours.',
      [
        {
          text: 'OK',
          onPress: () => {
            setSubject('');
            setMessage('');
            setSelectedCategory('');
          }
        }
      ]
    );
  };

  return (
    <LinearGradient colors={['#1F2937', '#111827']} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Contact Support</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.contactMethodsSection}>
            <Text style={styles.sectionTitle}>Contact Methods</Text>
            {contactMethods.map((method) => (
              <TouchableOpacity key={method.id} style={styles.contactMethodCard}>
                <View style={[styles.methodIcon, { backgroundColor: `${method.color}20` }]}>
                  <MaterialCommunityIcons name={method.icon as any} size={24} color={method.color} />
                </View>
                <View style={styles.methodContent}>
                  <Text style={styles.methodTitle}>{method.title}</Text>
                  <Text style={styles.methodSubtitle}>{method.subtitle}</Text>
                </View>
                <MaterialCommunityIcons name="chevron-right" size={20} color="#6B7280" />
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.ticketSection}>
            <Text style={styles.sectionTitle}>Submit Support Ticket</Text>
            
            <View style={styles.categorySection}>
              <Text style={styles.inputLabel}>Select Category</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
                {supportCategories.map((category) => (
                  <TouchableOpacity
                    key={category.id}
                    style={[
                      styles.categoryCard,
                      selectedCategory === category.id && styles.selectedCategory
                    ]}
                    onPress={() => setSelectedCategory(category.id)}
                  >
                    <MaterialCommunityIcons
                      name={category.icon as any}
                      size={20}
                      color={selectedCategory === category.id ? '#FFFFFF' : '#6B7280'}
                    />
                    <Text style={[
                      styles.categoryTitle,
                      selectedCategory === category.id && styles.selectedCategoryText
                    ]}>
                      {category.title}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Subject</Text>
              <TextInput
                style={styles.textInput}
                value={subject}
                onChangeText={setSubject}
                placeholder="Brief description of your issue"
                placeholderTextColor="#6B7280"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Message</Text>
              <TextInput
                style={[styles.textInput, styles.messageInput]}
                value={message}
                onChangeText={setMessage}
                placeholder="Please describe your issue in detail..."
                placeholderTextColor="#6B7280"
                multiline
                numberOfLines={6}
                textAlignVertical="top"
              />
            </View>

            <TouchableOpacity style={styles.submitButton} onPress={handleSubmitTicket}>
              <MaterialCommunityIcons name="send" size={20} color="#FFFFFF" />
              <Text style={styles.submitButtonText}>Submit Ticket</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.faqSection}>
            <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
            <View style={styles.faqCard}>
              <Text style={styles.faqQuestion}>How do I reset my password?</Text>
              <Text style={styles.faqAnswer}>
                Go to the login screen and tap "Forgot Password". Enter your email address and follow the instructions sent to your email.
              </Text>
            </View>
            <View style={styles.faqCard}>
              <Text style={styles.faqQuestion}>How do I schedule an appointment?</Text>
              <Text style={styles.faqAnswer}>
                Navigate to the Appointments tab and tap the "+" button. Select your preferred date and time from the available slots.
              </Text>
            </View>
            <View style={styles.faqCard}>
              <Text style={styles.faqQuestion}>How do I update my profile information?</Text>
              <Text style={styles.faqAnswer}>
                Go to the More tab and select "Edit Profile". Make your changes and tap the save button.
              </Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  placeholder: {
    width: 40,
  },
  scrollContainer: {
    padding: 16,
  },
  contactMethodsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  contactMethodCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  methodIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  methodContent: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  methodSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  ticketSection: {
    marginBottom: 24,
  },
  categorySection: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  categoryScroll: {
    marginBottom: 8,
  },
  categoryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    marginRight: 8,
    alignItems: 'center',
    minWidth: 100,
  },
  selectedCategory: {
    backgroundColor: '#5E5CE6',
  },
  categoryTitle: {
    fontSize: 12,
    color: '#374151',
    marginTop: 4,
    textAlign: 'center',
  },
  selectedCategoryText: {
    color: '#FFFFFF',
  },
  inputGroup: {
    marginBottom: 16,
  },
  textInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    color: '#111827',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  messageInput: {
    height: 120,
  },
  submitButton: {
    backgroundColor: '#5E5CE6',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  faqSection: {
    marginBottom: 24,
  },
  faqCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
});

export default SupportScreen;


