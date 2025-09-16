import {NavigationProp, useNavigation} from '@react-navigation/native';
import {AxiosError} from 'axios';
import React, {useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  Dimensions,
  FlatList,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import DocumentPicker from 'react-native-document-picker';
import Toast from 'react-native-toast-message';
import ArrowUpload from '../../assets/ArrowUpload';
import Dissmiss from '../../assets/Dissmiss';
import DropdownArrow from '../../assets/Dropdown';
import WDRA from '../../assets/WDRA';
import ButtonWithAutoWidth from '../../components/ButtonWithAutoWidth';
import CheckBox from '../../components/CheckBox';
import CustomButton from '../../components/CustomButton';
import CustomInputText from '../../components/CustomInputText';
import DropdownInput from '../../components/customDropdown';
import HeaderComponent from '../../components/Header';
import MapComponent, {Address} from '../../components/MapComponent';
import useTranslatedStates from '../../components/State';
import textStyles from '../../components/textStyles';
import Layout from '../../layouts/layout';
import {warehouseApi} from '../../service/api';
import {Warehouse} from '../../types/entities';
import {
  validatePhone,
  validatePinCode,
  validateWarehouseName,
} from '../../utils/ValidateFunctions';
const {width, height} = Dimensions.get('window');

interface Document {
  fileCopyUri: string | null;
  name: string;
  size: number;
  type: string;
  uri: string;
}

interface Errors {
  mobileError: string;
  pinError: string;
  wError: string;
}

const AddWarehouse = ({route}: {route: any}) => {
  const statesOfIndia = useTranslatedStates();
  const data = route.params ? route.params.data : [];
  const {t} = useTranslation();
  const [isClicked, setIsClicked] = useState<boolean | undefined>(false);
  const [autoSelectedState, setAutoSelectedState] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [SelectedUnit, setSelectedUnit] = useState<string>('');
  const [menu, setMenu] = useState<number>(0);
  const [doc3, setDoc3] = useState<Document | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [Address, setAddress] = useState<Address | null | undefined>(null);
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();
  const [warehouseId, setWarehouseId] = useState<string>('');
  const mappingFunction = (item: {name: any; id: any}) => `${item.name}`;
  const [inputs, setInputs] = useState<{[key: string]: string | number}>({
    warehouse_name: '',
    warehouse_id: '',
    locality_area: '',
    landmark: '',
    pincode: '',
    city: '',
    mobile_number: '',
    total_capacity: '',
    filled_capacity: '',
  });
  const [inputs1, setInputs1] = useState<{[key: string]: string}>({
    managerName: '',
    email: '',
    password: '',
  });
  const [WDRARegister, setWDRARegister] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [errors, setErrors] = useState<Errors>({
    mobileError: '',
    pinError: '',
    wError: '',
  });
  const [facilities, setFacilities] = useState<string[]>([]);
  const [coordinates, setCoordinates] = useState({
    latitude: 0,
    longitude: 0,
  });
  const scrollRef = useRef<ScrollView>(null);
  const toggleSwitch = () => setWDRARegister(previousState => !previousState);

  const Unit = [{unit: 'MT'}, {unit: 'QT'}];
  const [SelectedTotalCapacityUnit, setSelectedTotalCapacityUnit] =
    useState<string>('');

  const selectDoc = async (
    setDoc: React.Dispatch<React.SetStateAction<Document | null>>,
    setErrorMessage: React.Dispatch<React.SetStateAction<string | null>>,
  ) => {
    try {
      const doc = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.pdf],
      });
      const maxSizeInBytes = 10 * 1024 * 1024;
      if (doc?.size && doc.size > maxSizeInBytes) {
        setErrorMessage('Document size exceeds the limit (10 MB)');
        return;
      }
      setDoc(doc as Document);
      setErrorMessage(null);
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
      } else {
        console.error('Document selection failed:', err);
        setErrorMessage('An error occurred while selecting the document');
      }
    }
  };

  const handleSelectDoc = () => {
    selectDoc(setSelectedDoc, setErrorMessage);
  };

  const handleTextChange = (key: string) => (text: string, num?: boolean) => {
    setInputs(prevInputs => ({
      ...prevInputs,
      [key]: num ? Number(text) : text,
    }));
  };
  const handleTextChange1 = (key: string) => (text: string) => {
    setInputs1(prevInputs => ({
      ...prevInputs,
      [key]: text,
    }));
  };

  useEffect(() => {
    // Early return if no address or already auto-selected
    if (!Address || autoSelectedState || !Address.State) {
      return;
    }

    // Only update inputs if address has changed
    setInputs(prevInputs => ({
      ...prevInputs,
      locality_area: Address.locality_area || prevInputs.locality_area,
      landmark: Address.landmark || prevInputs.landmark,
      pincode: Address.pincode || prevInputs.pincode,
      city: Address.city || prevInputs.city,
      State: Address.State,
    }));

    // Auto-select state from dropdown based on address - only if states are loaded
    if (Address.State && statesOfIndia && statesOfIndia.length > 0) {
      const stateName = Address.State.toLowerCase().trim();

      // Try exact match first
      let matchingState = statesOfIndia.find(
        state => state.name.toLowerCase() === stateName,
      );

      // If no exact match, try partial match
      if (!matchingState) {
        matchingState = statesOfIndia.find(
          state =>
            state.name.toLowerCase().includes(stateName) ||
            stateName.includes(state.name.toLowerCase()),
        );
      }

      // If still no match, try common abbreviations/variations
      if (!matchingState) {
        const stateVariations: {[key: string]: string} = {
          delhi: 'Delhi',
          'new delhi': 'Delhi',
          'nct of delhi': 'Delhi',
          'national capital territory of delhi': 'Delhi',
          maharashtra: 'Maharashtra',
          karnataka: 'Karnataka',
          'tamil nadu': 'Tamil Nadu',
          'andhra pradesh': 'Andhra Pradesh',
          telangana: 'Telangana',
          gujarat: 'Gujarat',
          rajasthan: 'Rajasthan',
          punjab: 'Punjab',
          haryana: 'Haryana',
          'uttar pradesh': 'Uttar Pradesh',
          'madhya pradesh': 'Madhya Pradesh',
          bihar: 'Bihar',
          'west bengal': 'West Bengal',
          odisha: 'Odisha',
          jharkhand: 'Jharkhand',
          chhattisgarh: 'Chhattisgarh',
          uttarakhand: 'Uttarakhand',
          'himachal pradesh': 'Himachal Pradesh',
          'jammu and kashmir': 'Jammu and Kashmir',
          ladakh: 'Ladakh',
          chandigarh: 'Chandigarh',
          puducherry: 'Puducherry',
          goa: 'Goa',
          'daman and diu': 'Daman and Diu',
          'dadra and nagar haveli': 'Dadra and Nagar Haveli',
          lakshadweep: 'Lakshadweep',
          'andaman and nicobar islands': 'Andaman and Nicobar Islands',
        };

        const normalizedState = stateVariations[stateName];
        if (normalizedState) {
          matchingState = statesOfIndia.find(
            state => state.name === normalizedState,
          );
        }
      }

      if (matchingState) {
        setSelectedItem(matchingState);
        setAutoSelectedState(true);
        console.log('Auto-selected state:', matchingState.name);
      } else {
        // Special handling for Delhi and other NCR states
        const stateName = Address.State.toLowerCase().trim();
        if (
          stateName.includes('delhi') ||
          stateName === 'delhi' ||
          stateName === 'new delhi' ||
          stateName === 'nct of delhi'
        ) {
          // Create a Delhi state object directly
          const delhiState = {id: 'DL', name: 'Delhi'};
          setSelectedItem(delhiState);
          setAutoSelectedState(true);
          console.log('Auto-selected state: Delhi (special case)');
        } else {
          // Only log once to avoid spam for other unmatched states
          if (!autoSelectedState) {
            console.log('Could not find matching state for:', Address.State);
          }
        }
      }
    }
  }, [
    Address?.State,
    Address?.locality_area,
    Address?.landmark,
    Address?.pincode,
    Address?.city,
    statesOfIndia,
    autoSelectedState,
  ]);

  const handleAddWarehouse = async () => {
    try {
      const filteredInputs = Object.fromEntries(
        Object.entries(inputs).filter(([key, value]) => value !== ''),
      );

      const payload = {
        ...filteredInputs,
        total_capacity: Number(filteredInputs.total_capacity),
        filled_capacity: Number(filteredInputs.filled_capacity),
        Facilities: facilities,
        latitude: coordinates.latitude,
        longitude: coordinates.longitude,
      };
      console.log('[payload]', payload);
      const response = await warehouseApi.addWarehouse(payload);

      if (response.data) {
        Toast.show({
          text1: t('Success'),
          text2: t('Warehouse_added'),
        });
        setWarehouseId((response.data.data as Warehouse)._id);
        setMenu(1);
        navigation.goBack();
      }
    } catch (error: any) {
      console.log('15==', error?.response?.data.error);
      setMenu(0);
      if (error instanceof AxiosError) {
        Toast.show({
          type: 'error',
          text1: error?.response?.data.error,
        });
      } else {
        Toast.show({
          type: 'error',
          text1: 'Error!',
        });
      }
    }
  };

  const handleContinue = () => {
    const wError = validateWarehouseName(String(inputs.warehouse_name));
    const mobError = validatePhone(String(inputs.mobile_number));
    const pError = validatePinCode(String(inputs.pincode).length);
    setErrors({
      mobileError: mobError,
      pinError: pError,
      wError: wError,
    });

    // Check for mandatory fields
    if (
      !inputs.warehouse_name ||
      !inputs.warehouse_id ||
      !inputs.locality_area ||
      !inputs.pincode ||
      !inputs.city ||
      !inputs.mobile_number ||
      !inputs.total_capacity ||
      !inputs.filled_capacity ||
      selectedItem === null ||
      !SelectedUnit ||
      !SelectedTotalCapacityUnit
    ) {
      // You could add a general error message here
      return;
    }

    if (mobError || pError) {
      return;
    } else if (wError) {
      scrollRef.current?.scrollTo({y: 0});
    } else {
      setMenu(1);
    }
  };
  const handleFacilitiesChange = (value: string) => {
    setFacilities(prevFacilities => {
      if (prevFacilities.includes(value)) {
        // Remove the value
        return prevFacilities.filter(item => item !== value);
      } else {
        // Add the value
        return [...prevFacilities, value];
      }
    });
  };

  const handleNavigation = () => {
    const temp = data;
    temp.push(inputs);
    navigation.navigate('Warehouse', {});
  };
  const allFieldsFilled =
    inputs.warehouse_name !== '' &&
    inputs.warehouse_id !== '' &&
    inputs.locality_area !== '' &&
    inputs.pincode !== '' &&
    inputs.city !== '' &&
    inputs.mobile_number !== '' &&
    inputs.total_capacity !== '' &&
    inputs.filled_capacity !== '' &&
    selectedItem !== null &&
    SelectedUnit !== '' &&
    SelectedTotalCapacityUnit !== '';

  // Refine DropdownInput's setSelectedValue type
  const handleSetSelectedValue =
    (setter: React.Dispatch<React.SetStateAction<string>>) =>
    (value: string | string[]) => {
      setter(typeof value === 'string' ? value : value[0] || '');
    };

  const handleBack = () => {
    if (menu === 1) {
      setMenu(0);
    } else {
      navigation.goBack();
    }
  };
  return (
    <View style={{flex: 1, backgroundColor: '#ffffff'}}>
      <Layout>
        <HeaderComponent title={t('Add warehouse')} onPressBack={handleBack} />
        <KeyboardAvoidingView
          style={{flex: 1}}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 8 : 0}>
          <View style={{marginHorizontal: 16, flex: 1}}>
            {menu == 0 ? (
              <>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <View
                    style={{
                      width: '48%',
                      height: 6,
                      borderRadius: 4,
                      backgroundColor: '#0038FF',
                    }}
                  />
                  <View
                    style={{
                      width: '48%',
                      height: 6,
                      borderRadius: 4,
                      backgroundColor: '#CEDAE5',
                    }}
                  />
                </View>
                <Text
                  style={[
                    textStyles.headingH6_5,
                    {color: '#1c1c1c', marginTop: 24, marginBottom: 6},
                  ]}>
                  {t('Warehouse details')}
                </Text>

                <ScrollView
                  style={{flex: 1, marginBottom: 5}}
                  ref={scrollRef}
                  showsVerticalScrollIndicator={true}
                  keyboardShouldPersistTaps="handled"
                  contentContainerStyle={{paddingBottom: 20}}>
                  <View style={{marginBottom: 12}}>
                    <View
                      style={{
                        marginVertical: '2%',
                        borderWidth: 1,
                        borderRadius: 7,
                      }}>
                      <CustomInputText
                        txt={String(inputs?.warehouse_name || '')}
                        PlaceHolder={t('warehouse_name')}
                        onTextChange={handleTextChange('warehouse_name')}
                      />
                    </View>
                    {errors.wError && (
                      <Text style={styles.errorText}>{errors.wError}</Text>
                    )}

                    <View
                      style={{
                        marginVertical: '2%',
                        borderWidth: 1,
                        borderRadius: 7,
                      }}>
                      <CustomInputText
                        txt={String(inputs.warehouse_id || '')}
                        PlaceHolder={t('Warehouse_ID')}
                        onTextChange={handleTextChange('warehouse_id')}
                      />
                    </View>

                    <View
                      style={{
                        marginVertical: '2%',
                        height: 250,
                        borderWidth: 1,
                        borderRadius: 7,
                      }}>
                      <MapComponent
                        onAddressSelected={(address, markerPos) => {
                          setAddress(address);
                          if (markerPos) {
                            setCoordinates(markerPos);
                          }
                        }}
                      />
                    </View>

                    <View
                      style={{
                        marginVertical: '2%',
                        borderWidth: 1,
                        borderRadius: 7,
                      }}>
                      <CustomInputText
                        PlaceHolder={t('Locality')}
                        txt={Address?.locality_area || ''}
                        onTextChange={handleTextChange('locality_area')}
                      />
                    </View>

                    <View
                      style={{
                        marginVertical: '2%',
                        borderWidth: 1,
                        borderRadius: 7,
                      }}>
                      <CustomInputText
                        txt={String(inputs.landmark || '')}
                        PlaceHolder={t('Landmark')}
                        onTextChange={handleTextChange('landmark')}
                      />
                    </View>

                    <View
                      style={{
                        marginVertical: '2%',
                        borderWidth: 1,
                        borderRadius: 7,
                      }}>
                      <CustomInputText
                        PlaceHolder={t('Pin_code')}
                        txt={Address?.pincode || ''}
                        onTextChange={handleTextChange('pincode')}
                        keyboard="numeric"
                      />
                    </View>
                    {errors.pinError && (
                      <Text style={styles.errorText}>{errors.pinError}</Text>
                    )}

                    <View
                      style={{
                        marginVertical: '2%',
                        borderWidth: 1,
                        borderRadius: 7,
                      }}>
                      <CustomInputText
                        PlaceHolder={t('City')}
                        txt={Address?.city || ''}
                        onTextChange={handleTextChange('city')}
                      />
                    </View>

                    {/* State Dropdown */}
                    <View style={{marginVertical: '2%', position: 'relative'}}>
                      <TouchableOpacity
                        style={{
                          width: '100%',
                          height: 55,
                          justifyContent: 'center',
                          borderWidth: 1,
                          borderRadius: 7,
                          paddingHorizontal: 12,
                        }}
                        onPress={() => {
                          setIsClicked(!isClicked);
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}>
                          <View>
                            {selectedItem != null && (
                              <Text style={textStyles.bodyB4}>
                                {t('State')}
                              </Text>
                            )}
                            <Text
                              style={
                                selectedItem == null
                                  ? textStyles.bodyB3
                                  : [textStyles.headingH8, {color: 'black'}]
                              }>
                              {selectedItem == null
                                ? `${t('State')}`
                                : mappingFunction(selectedItem)}
                            </Text>
                          </View>
                          <DropdownArrow />
                        </View>
                      </TouchableOpacity>

                      {isClicked && (
                        <View style={styles.stateDropdown}>
                          <ScrollView
                            showsVerticalScrollIndicator={false}
                            style={{maxHeight: 200}}
                            nestedScrollEnabled={true}>
                            {statesOfIndia?.map((item, index) => (
                              <TouchableOpacity
                                key={`state-${index}`}
                                style={{
                                  width: '100%',
                                  borderRadius: 8,
                                  height: 50,
                                  justifyContent: 'center',
                                  paddingHorizontal: 10,
                                }}
                                onPress={() => {
                                  console.log('Selected state:', item.name);
                                  setSelectedItem(item);
                                  setAutoSelectedState(false);
                                  setInputs(prevInputs => ({
                                    ...prevInputs,
                                    State: item.name,
                                  }));
                                  setIsClicked(false);
                                }}
                                activeOpacity={0.7}>
                                <Text
                                  style={{
                                    fontWeight: 'bold',
                                    color: 'black',
                                    fontSize: 16,
                                  }}>
                                  {mappingFunction(item)}
                                </Text>
                              </TouchableOpacity>
                            ))}
                          </ScrollView>
                        </View>
                      )}
                    </View>

                    <View
                      style={{
                        marginVertical: '2%',
                        borderWidth: 1,
                        borderRadius: 7,
                      }}>
                      <CustomInputText
                        PlaceHolder={t('Mobile_number')}
                        onTextChange={handleTextChange('mobile_number')}
                        keyboard="phone-pad"
                        maxLength={10}
                        txt={String(inputs.mobile_number || '')}
                        returnKeyType="done"
                      />
                    </View>
                    {errors.mobileError && (
                      <Text style={styles.errorText}>{errors.mobileError}</Text>
                    )}

                    {/* Capacity and Unit Fields */}
                    <View
                      style={{
                        marginVertical: '2%',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}>
                      <View
                        style={{width: '60%', borderWidth: 1, borderRadius: 7}}>
                        <CustomInputText
                          PlaceHolder={t('Total capacity')}
                          onTextChange={handleTextChange('total_capacity')}
                          keyboard="numeric"
                          onSubmitEditing={() => Keyboard.dismiss()}
                          txt={String(inputs.total_capacity || '')}
                        />
                      </View>
                      <View
                        style={{
                          width: '35%',
                          height: 55, // Ensure consistent height
                          justifyContent: 'center',
                        }}>
                        <DropdownInput
                          selectedValue={SelectedTotalCapacityUnit}
                          setSelectedValue={handleSetSelectedValue(
                            setSelectedTotalCapacityUnit,
                          )}
                          items={Unit.map(u => u.unit)}
                          label="Unit"
                          placeholder={t('Unit')}
                          height="100%"
                          width="100%" // Adjust width to fit container
                        />
                      </View>
                    </View>

                    <View
                      style={{
                        marginVertical: '2%',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}>
                      <View
                        style={{width: '60%', borderWidth: 1, borderRadius: 7}}>
                        <CustomInputText
                          PlaceHolder={t('Filled capacity')}
                          onTextChange={handleTextChange('filled_capacity')}
                          keyboard="numeric"
                          onSubmitEditing={() => Keyboard.dismiss()}
                          txt={String(inputs.filled_capacity || '')}
                          returnKeyType="done"
                        />
                      </View>
                      <View
                        style={{
                          width: '35%',
                          height: 55,
                          justifyContent: 'center',
                        }}>
                        <DropdownInput
                          selectedValue={SelectedUnit}
                          setSelectedValue={handleSetSelectedValue(
                            setSelectedUnit,
                          )}
                          items={Unit.map(u => u.unit)}
                          label="Unit"
                          placeholder={t('Unit')}
                          height="100%"
                          width="100%"
                        />
                      </View>
                    </View>
                  </View>

                  <View style={{marginTop: 20}}>
                    <CustomButton
                      text={`${t('save_countinue')}`}
                      txtcolor="#FFFFFF"
                      bgcolor="#0C447D"
                      borderColor="#0C447D"
                      role="iButton"
                      onPress={() => handleContinue()}
                      disabled={!allFieldsFilled}
                    />
                  </View>
                </ScrollView>
              </>
            ) : null}

            {menu == 1 ? (
              <>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}>
                  <TouchableOpacity
                    style={{
                      width: '48%',
                      height: 6,
                      borderRadius: 4,
                      backgroundColor: '#CEDAE5',
                    }}
                  />
                  <TouchableOpacity
                    style={{
                      width: '48%',
                      height: 6,
                      borderRadius: 4,
                      backgroundColor: '#0038FF',
                    }}
                  />
                </View>
                <Text
                  style={[
                    textStyles.headingH6_5,
                    {color: '#1c1c1c', marginTop: 24, marginBottom: 16},
                  ]}>
                  {t('WDRA_facilities')}
                </Text>

                <ScrollView
                  style={{flex: 1}}
                  showsVerticalScrollIndicator={true}
                  contentContainerStyle={{paddingBottom: 20}}>
                  <View
                    style={{
                      flexDirection: 'row',
                      marginBottom: 17,
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}>
                    <Text style={[textStyles.headingH7, {color: '#1c1c1c'}]}>
                      {t('WDRA_registered')}
                    </Text>
                    <Switch
                      value={WDRARegister}
                      onValueChange={toggleSwitch}
                      trackColor={{false: '#E6E6E6', true: '#E6E6E6'}}
                      thumbColor={WDRARegister ? '#0C447D' : '#707371'}
                    />
                  </View>

                  {selectedDoc == null ? (
                    <View
                      style={{
                        alignItems: 'center',
                        gap: 12,
                        paddingHorizontal: 12,
                        paddingVertical: 26,
                        borderStyle: 'dashed',
                        borderWidth: 1,
                        borderColor: '#86A2BE',
                        borderRadius: 8,
                        backgroundColor: '#F7F7F7',
                        marginBottom: 16,
                      }}>
                      <Text
                        style={[
                          textStyles.headingH7,
                          {
                            color: 'black',
                          },
                        ]}>
                        {t('WDRA_certificate')}
                      </Text>
                      <Text
                        style={[
                          textStyles.bodyB3,
                          {
                            color: '#707371',
                          },
                        ]}>
                        {t('File_format')} : Pdf
                      </Text>
                      <View style={{width: '42%'}}>
                        <ButtonWithAutoWidth
                          text="  Upload"
                          role="iButton"
                          component={() => <ArrowUpload />}
                          txtcolor="#FFFFFF"
                          bgcolor="#0C447D"
                          borderColor="#0C447D"
                          disabled={!WDRARegister}
                          onPress={handleSelectDoc}
                        />
                      </View>
                    </View>
                  ) : (
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 16,
                      }}>
                      <View
                        style={{
                          flexDirection: 'row',
                          gap: 12,
                          alignItems: 'center',
                        }}>
                        <WDRA height={72} width={72} />
                        <View style={{gap: 8}}>
                          <Text
                            style={{
                              fontWeight: '500',
                              color: 'black',
                              fontSize: 16,
                              lineHeight: 19.2,
                            }}>
                            {t('WDRA_certificate')}
                          </Text>
                        </View>
                      </View>
                      <TouchableOpacity
                        onPress={() => setSelectedDoc(null)}
                        style={{
                          width: 26,
                          height: 26,
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: '#C1C4C2',
                          borderRadius: 12,
                        }}>
                        <Dissmiss />
                      </TouchableOpacity>
                    </View>
                  )}

                  <View style={{gap: 8, marginVertical: 16}}>
                    <Text style={[textStyles.headingH7, {color: '#1c1c1c'}]}>
                      {t('Facilities')}
                    </Text>
                    <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                      {t('Add_facilities')}
                    </Text>
                    <View style={{gap: 10}}>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 8,
                        }}>
                        <CheckBox
                          onPress={() => handleFacilitiesChange('Security')}
                        />
                        <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                          24 x 7 {t('security')}
                        </Text>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 8,
                        }}>
                        <CheckBox
                          onPress={() => handleFacilitiesChange('Cold storage')}
                        />
                        <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                          {t('Cold_storage')}
                        </Text>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 8,
                        }}>
                        <CheckBox
                          onPress={() => handleFacilitiesChange('Dry storage')}
                        />
                        <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                          {t('Dry_storage')}
                        </Text>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 8,
                        }}>
                        <CheckBox
                          onPress={() => handleFacilitiesChange('Bank Loan')}
                        />
                        <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                          {t('Bank_loan')}
                        </Text>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 8,
                        }}>
                        <CheckBox
                          onPress={() => handleFacilitiesChange('license')}
                        />
                        <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                          {t('license')}
                        </Text>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 8,
                        }}>
                        <CheckBox
                          onPress={() => handleFacilitiesChange('Logistics')}
                        />
                        <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                          {t('Logistics')}
                        </Text>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 8,
                        }}>
                        <CheckBox
                          onPress={() =>
                            handleFacilitiesChange('Climate control')
                          }
                        />
                        <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                          {t('Climate_control')}
                        </Text>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 8,
                        }}>
                        <CheckBox
                          onPress={() => handleFacilitiesChange('Fire safety')}
                        />
                        <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                          {t('Fire_safety')}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <View style={{marginTop: 20}}>
                    <CustomButton
                      text={`${t('save_countinue')}`}
                      txtcolor="#FFFFFF"
                      bgcolor="#0C447D"
                      borderColor="#0C447D"
                      role="iButton"
                      onPress={() => {
                        handleAddWarehouse();
                      }}
                    />
                  </View>
                </ScrollView>
              </>
            ) : null}
          </View>
        </KeyboardAvoidingView>
      </Layout>
    </View>
  );
};

export default AddWarehouse;
const styles = StyleSheet.create({
  stateDropdown: {
    position: 'relative',
    top: 5,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 1000,
  },
  unitDropdown: {
    position: 'relative',
    top: 5,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 999,
  },
  errorText: {
    color: '#CC0000',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 12,
  },
});
