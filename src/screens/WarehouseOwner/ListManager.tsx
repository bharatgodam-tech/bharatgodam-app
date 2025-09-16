import React from 'react';
import { useCallback, useEffect, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
// Removed react-native-paper RadioButton
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import Plus from '../../assets/Plus';
import CustomButton from '../../components/CustomButton';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';
import { warehouseApi } from '../../service/api';
import { Manager } from '../../types/entities';
import { RootStackParamList } from '../../types/navigationTypes';
import { useTranslation } from 'react-i18next';
import { useFocusEffect } from '@react-navigation/native';

type ListScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'ListManager'
>;

const staticManagers: Manager[] = [
  { _id: '1', firstName: 'Alice', lastName: 'Johnson' },
  { _id: '2', firstName: 'Ritesh', lastName: 'Smith' },
  { _id: '3', firstName: 'Charlie', lastName: 'Brown' },
  { _id: '4', firstName: 'David', lastName: 'Williams' },
  { _id: '5', firstName: 'Emma', lastName: 'Davis' },
];

const ListManager: React.FC<ListScreenProps> = ({ navigation, route }) => {
  const [checked, setChecked] = useState('');
  const [managers, setManagers] = useState<Manager[]>(staticManagers);
  const { warehouse } = route.params;

  const { t } = useTranslation();

  const getManagers = async () => {
    try {
      const response = await warehouseApi.getWarehouseManagerbyOwner();
      console.log('API Managers:', response);

      if (response && Array.isArray(response)) {
        setManagers([ ...response]);
      }
    } catch (error) {
      console.error('Error fetching managers:', error);
    }
  };

  const assignManager = async () => {
    try {
      console.log(warehouse._id, checked);

      const response = await warehouseApi.assignWarehouseManager(
        warehouse?._id || '',
        checked,
      );

      if (response) {
        console.log('Manager data : ', response.data);
      }
      navigation.goBack();
    } catch (error: any) {
      console.error(error);
    }
  };

  useEffect(() => {
    getManagers();
  }, []);

  useFocusEffect(
    useCallback(() => {
      getManagers();
    }, [])
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <View style={{ flex: 1, gap: 4 }}>
        <View
          style={{
            marginTop: 25,
          }}>
          <HeaderComponent title={t("List of managers")} />
        </View>

        <Text
          style={[
            textStyles.bodyBoldB3,
            {
              marginLeft: 20,
              color: 'black',
              marginBottom: 10,
            },
          ]}>
          {t('Select a manager from the following list')}
        </Text>

        <ScrollView style={styles.radioButtonsContainer}>
          {managers.map(manager => (
            <View style={styles.radioButton}>
              <TouchableOpacity
                style={styles.androidRadioOuter}
                onPress={() => setChecked(manager._id)}
                activeOpacity={0.7}
              >
                <View style={styles.androidRadioOuterCircle}>
                  {checked === manager._id && <View style={styles.androidRadioInnerCircle} />}
                </View>
              </TouchableOpacity>
              <Text style={styles.radioButtonText}>{manager.firstName}</Text>
            </View>
          ))}
        </ScrollView>

        <TouchableOpacity
          style={{
            gap: 4,
            padding: 4,
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => {
            navigation.navigate('Add Manager');
          }}>
          <Plus color={'#0C447D'} props={undefined} />
          <Text style={[textStyles.buttonTextUnderline]}>{t('Add manager')}</Text>
        </TouchableOpacity>

        <View style={styles.buttonContainer}>
          <CustomButton
            role="iButton"
            text={t("Select a manager")}
            txtcolor="#FFFFFF"
            bgcolor="#0C447D"
            borderColor="#0C447D"
            onPress={assignManager}
            disabled={checked === ''}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  androidRadioOuter: {
    marginRight: 8,
    padding: 4,
  },
  androidRadioOuterCircle: {
    height: 22,
    width: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#0C447D',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  androidRadioInnerCircle: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: '#0C447D',
  },
  radioButtonsContainer: {
    padding: '1.5%',
    marginLeft: 10,
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1C1C1C',
    marginLeft: 5,
  },
  buttonContainer: {
    padding: 10,
    paddingTop: 15,
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ListManager;
