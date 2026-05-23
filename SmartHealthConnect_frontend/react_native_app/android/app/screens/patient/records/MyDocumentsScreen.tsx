// screens/records/MyDocumentsScreen.tsx
import { NavigationProp, useFocusEffect } from '@react-navigation/core';
import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, Image, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { getActorId } from '../../../utils/refreshWrapper';
import { getRecordsBasicInfoService } from '../../../services/patientService';

// --- Type Definitions ---
type DocumentType = 'prescription' | 'report' | 'scan' | 'written_prescription' | 'other';

interface Document {
  id: string;
  recordId: string;
  type: DocumentType;
  title: string;
  date: string;
  source: string;
}

interface MyDocumentsScreenProps {
  navigation: NavigationProp<any>;
  route: any;
}

// --- MOCK DATA (Replace with API data) ---
const mockDocuments: Document[] = [
  { id: '1', type: 'prescription', title: 'Prescription from Dr. Kumar', date: '2023-10-15', source: 'SmartHealth Connect' },
  { id: '2', type: 'report', title: 'Blood Test Report', date: '2023-10-12', source: 'Uploaded by You' },
  { id: '3', type: 'scan', title: 'Chest X-Ray Scan', date: '2023-09-28', source: 'Uploaded by You' },
  { id: '4', type: 'prescription', title: 'Follow-up Prescription', date: '2023-09-20', source: 'SmartHealth Connect' },
];

const categories: string[] = ['All', 'Prescriptions', 'Reports', 'Scans'];

// --- Sub-components with typed props ---



const DocumentItem: React.FC<{ item: Document; onPress: () => void }> = ({ item, onPress }) => {
  const getIcon = (type: DocumentType): { name: string; color: string } => {
    switch (type) {
      case 'prescription': return { name: 'file-document-outline', color: '#60A5FA' }; // Lighter blue for dark mode
      case 'report': return { name: 'file-chart-outline', color: '#34D399' }; // Lighter green
      case 'scan': return { name: 'radiology-box-outline', color: '#F87171' }; // Lighter red
      case 'written_prescription': return { name: 'file-edit-outline', color: '#FBBF24' }; // A distinct yellow/gold color
      default: return { name: 'file-question-outline', color: '#9CA3AF' };
    }
  };
  const icon = getIcon(item.type);

  return (
    <TouchableOpacity style={styles.docItem} onPress={onPress} activeOpacity={0.7}>
      <Icon name={icon.name} size={32} color={icon.color} style={styles.docIcon} />
      <View style={styles.docDetails}>
        <Text style={styles.docTitle} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.docSubtitle}>
          {item.date} • <Text style={{ color: item.source === 'Uploaded by You' ? '#34D399' : '#60A5FA' }}>{item.source}</Text>
        </Text>
      </View>
      <Icon name="chevron-right" size={24} color="#6B7280" />
    </TouchableOpacity>
  );
};

const EmptyState: React.FC<{ onUpload: () => void }> = ({ onUpload }) => (
    <View style={styles.emptyContainer}>
        <Image source={require('../../../assets/images/empty_folder.png')} style={styles.emptyImage} />
        <Text style={styles.emptyTitle}>No Documents Yet</Text>
        <Text style={styles.emptySubtitle}>Keep your prescriptions, reports, and scans organized in one place.</Text>
        <TouchableOpacity style={styles.uploadButton} onPress={onUpload}>
            <Icon name="upload-outline" size={20} color="#FFFFFF" />
            <Text style={styles.uploadButtonText}>Upload Document</Text>
        </TouchableOpacity>
    </View>
);

// --- Main Screen Component ---
const MyDocumentsScreen: React.FC<MyDocumentsScreenProps> = ({ navigation, route }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [recordsData, setRecordsData] = useState<any[]>([]);
  const { actorId } = route.params || {};
  let patientId: string | null = null;
  if (!actorId) {
    patientId = getActorId();
  } else {
    patientId = actorId;
  }
  useFocusEffect(
    useCallback(() => {
      const fetchRecordsBasicInfo = async () => {
        if (!patientId) {
          Alert.alert("Error", "Missing required information.");
          navigation.goBack();
          return;
        }
        try {
          const data = await getRecordsBasicInfoService(navigation, patientId);
          setRecordsData(data);

        } catch (error) {
          Alert.alert("Error", "Could not load appointment details.");
        }
      };
      fetchRecordsBasicInfo();
      }, [patientId]
    )
  );


  const handleUpload = (): void => {  
    if (actorId) {
      navigation.navigate('UploadDocumentScreen', { actorId });
    } else {
      navigation.navigate('UploadDocumentScreen');
    }
    console.log("Upload new document initiated");
  };

  const handleViewDocument = (doc: Document): void => {
    if (doc.type == 'prescription') {
      if (actorId) {
        navigation.navigate('PrescriptionDetailScreen', { prescriptionId: doc.id, actorId });
      } else {
        navigation.navigate('PrescriptionDetailScreen', { prescriptionId: doc.id });
      }
    } else {
      navigation.navigate('DocumentViewerScreen', { documentId: doc.id });
    }
  };

  const filteredDocuments = recordsData.filter(doc =>
    selectedCategory === 'All' || doc.type === selectedCategory.slice(0, -1).toLowerCase()
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}></Text>
      </View>

      <View style={{ paddingHorizontal: 16 }}>
        <FlatList
          data={categories}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.chip, selectedCategory === item && styles.chipSelected]}
              onPress={() => setSelectedCategory(item)}
            >
              <Text style={[styles.chipText, selectedCategory === item && styles.chipTextSelected]}>{item}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      <FlatList
        data={filteredDocuments}
        keyExtractor={(item) => item.recordId}
        renderItem={({ item }) => <DocumentItem item={item} onPress={() => handleViewDocument(item)} />}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={<EmptyState onUpload={handleUpload} />}
      />

      {filteredDocuments.length > 0 && (
        <TouchableOpacity style={styles.fab} onPress={handleUpload}>
          <Icon name="plus" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

// --- DARK THEME STYLES ---
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#111827' // Dark blue-gray background
  },
  header: {
    padding: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#F9FAFB', // Light text
  },
  listContainer: { 
    paddingHorizontal: 16, 
    paddingTop: 16,
    paddingBottom: 80 
  },
  chip: { 
    backgroundColor: '#1F2937', // Dark surface color
    paddingVertical: 8, 
    paddingHorizontal: 16, 
    borderRadius: 20, 
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#374151', // Subtle border for dark mode
  },
  chipSelected: { 
    backgroundColor: '#5E5CE6', // Primary action color remains
    borderColor: '#5E5CE6',
  },
  chipText: { 
    color: '#D1D5DB', // Light gray for inactive text
    fontWeight: '600' 
  },
  chipTextSelected: { 
    color: '#FFFFFF' // White text for selected chip
  },
  docItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#1F2937', // Dark surface color
    padding: 16, 
    borderRadius: 12, 
    marginBottom: 12, 
    borderWidth: 1,
    borderColor: '#374151', // Subtle border
  },
  docIcon: { 
    marginRight: 16 
  },
  docDetails: { 
    flex: 1 
  },
  docTitle: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#F9FAFB' // Light primary text
  },
  docSubtitle: { 
    fontSize: 12, 
    color: '#9CA3AF', // Dimmer gray for secondary text
    marginTop: 4 
  },
  fab: { 
    position: 'absolute', 
    right: 24, 
    bottom: 24, 
    width: 60, 
    height: 60, 
    borderRadius: 30, 
    backgroundColor: '#5E5CE6', 
    justifyContent: 'center', 
    alignItems: 'center', 
    elevation: 8, 
  },
  emptyContainer: { 
    flexGrow: 1,
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 32, 
    marginTop: 40 
  },
  emptyImage: { 
    width: 160, 
    height: 160, 
    marginBottom: 24, 
  },
  emptyTitle: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#F9FAFB' // Light text
  },
  emptySubtitle: { 
    fontSize: 16, 
    color: '#9CA3AF', // Dimmer gray text
    textAlign: 'center', 
    marginTop: 8,
    lineHeight: 24,
  },
  uploadButton: { 
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5E5CE6', // Primary action color
    paddingVertical: 12, 
    paddingHorizontal: 32, 
    borderRadius: 30, 
    marginTop: 24,
  },
  uploadButtonText: { 
    color: '#FFFFFF', 
    fontSize: 16, 
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default MyDocumentsScreen;