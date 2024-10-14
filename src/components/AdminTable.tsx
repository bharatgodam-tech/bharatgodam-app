import React from 'react';
import { View, Text, FlatList, Image, StyleSheet, ScrollView } from 'react-native';
import DropdownButton from './DropDownButton';

interface User {
  id: number;                       
  profilePhoto: string;             
  name: string;                     
  role: string;                    
  activeStatus: 'Active' | 'Inactive'; 
  verificationStatus: 'Approved' | 'Disapproved';
}

interface AdminPanelProps {
  data: User[];
  headers: string[];
  showVerification: boolean; 
}

const AdminPanel: React.FC<AdminPanelProps> = ({ data, headers, showVerification }) => {
  const renderRow = ({ item }: { item: User }) => (
    <View style={styles.row}>
      <ScrollView horizontal contentContainerStyle={styles.rowContent}>
        <Image source={{ uri: item.profilePhoto }} style={styles.profilePhoto} />
        <Text style={styles.text}>{item.name}</Text>
        <Text style={styles.text}>{item.role}</Text>
        <View style={styles.emptyBox} />
        <View style={styles.emptyBox} />
        <View style={styles.emptyBox} />
        <DropdownButton options={['Active', 'Inactive']} selected={item.activeStatus} onSelect={(value) => {}} />
        {showVerification && (
          <DropdownButton options={['Approved', 'Disapproved']} selected={item.verificationStatus} onSelect={(value) => {}} />
        )}
      </ScrollView>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        {headers.map((header, index) => (
          <Text key={index} style={styles.headerText}>{header}</Text>
        ))}
        {showVerification && <Text style={styles.headerText}>Verification</Text>}
      </View>
      <FlatList 
        data={data} 
        renderItem={renderRow} 
        keyExtractor={(item) => item.id.toString()} 
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#f8f8f8',
  },
  headerRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 5,
  },
  headerText: {
    flex: 1,
    fontWeight: 'bold',
    fontSize: 14,
  },
  row: {
    paddingVertical: 15,
    backgroundColor: '#fff',
    marginBottom: 5,
  },
  rowContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    flex: 1,
    fontSize: 14,
  },
  profilePhoto: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  emptyBox: {
    flex: 1,
    backgroundColor: '#e0e0e0',
    height: 20,
  },
});

export default AdminPanel;
