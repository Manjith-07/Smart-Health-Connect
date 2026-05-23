// screens/patient/appointments/components/FilterModal.tsx
import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';

const FilterModal: React.FC<{ isVisible: boolean, onClose: () => void, onApply: (filters: any) => void }> = ({
  isVisible,
  onClose,
  onApply,
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isVisible}
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>Filters</Text>
          {/* Add your filter components here (Sliders, Pickers, etc.) */}
          <Text style={styles.placeholderText}>Filter options (e.g., Availability, Distance, Hospital) will go here.</Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity onPress={onClose} style={[styles.button, styles.closeButton]}>
                <Text style={styles.buttonText}>Close</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onApply({})} style={[styles.button, styles.applyButton]}>
                <Text style={styles.buttonText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContent: { backgroundColor: '#2A2D3A', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 24, height: '60%' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 20 },
  placeholderText: { flex: 1, color: '#9CA3AF', fontSize: 16, textAlign: 'center', marginTop: 40 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between' },
  button: { flex: 1, padding: 16, borderRadius: 15, alignItems: 'center' },
  closeButton: { backgroundColor: '#4a4e5a', marginRight: 8 },
  applyButton: { backgroundColor: '#5E5CE6', marginLeft: 8 },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
});

export default FilterModal;