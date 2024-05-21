import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { FlatList } from 'react-native-gesture-handler';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';


interface Role {
  name: string;
  backgroundColor: string;
  image: any;
}

const ChooseRoleScreen: React.FC = () => {
  const roles = [
    { name: 'Farmer', backgroundColor: '#E1F5FF', image: require('../../assets/images/Group.png') },
    { name: 'FPO', backgroundColor: '#FFF4BF', image: require('../../assets/images/Group.png') },
    { name: 'Trader', backgroundColor: '#FFD3D2', image: require('../../assets/images/Group.png') },
  ];

  const handleRoleSelection = (roleName: string) => {
    // Handle role selection here
    console.log('Selected role:', roleName);
  };

  const renderRoleItem = ({ item }: { item: Role }) => {
    return (
      <TouchableOpacity
        style={[styles.roleContainer, { backgroundColor: item.backgroundColor }]}
        onPress={() => handleRoleSelection(item.name)}
      >
        <Image source={item.image} style={styles.roleImage} />
        <View style={styles.roleInfo}>
          <Text style={[textStyles.headingH7, styles.roleName]}>{item.name}</Text>
          {/* Additional information if needed */}
        </View>
      </TouchableOpacity>
    );
  };

  return (

    <View style={styles.container}>
      <HeaderComponent title='Choose a role' />
      <FlatList
        data={roles}
        renderItem={renderRoleItem}
        keyExtractor={(item) => item.name}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  listContainer: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  roleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    marginVertical: 13,
    borderBottomWidth: 1,
    borderRadius: 15,
    borderBottomColor: '#ddd',
  },
  roleName: {
    color: '#000',
    marginLeft: 10,
  },
  roleImage: {
    width: 50,
    height: 70,
    borderRadius: 25,
    marginHorizontal: 10,
  },
  roleInfo: {
    flex: 1,
  },
});

export default ChooseRoleScreen;
