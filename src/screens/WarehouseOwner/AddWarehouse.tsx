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
  const [isClickedUnit, setIsClickedUnit] = useState<boolean | undefined>(
    false,
  );
  const [SelectedUnit, setSelectedUnit] = useState<string>('');
  const [isClicked, setIsClicked] = useState<boolean | undefined>(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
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
  const [facilities, setFacilities] = useState([])
  const [coordinates, setCoordinates] = useState({
    latitude: 0,
    longitude: 0
  })
  const scrollRef = useRef(null)
  const toggleSwitch = () => setWDRARegister(previousState => !previousState);

  const Unit = [{unit: 'MT'}, {unit: 'QT'}];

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
    if (Address) {
      setInputs(prevInputs => ({
        ...prevInputs,
        locality_area: Address.locality_area,
        landmark: Address.landmark,
        pincode: Address.pincode,
        city: Address.city,
        State: Address.State,
      }));
      const userState = statesOfIndia?.find(state => state?.name === Address.State)
      if(userState){
        setSelectedItem(userState)
      }
    }
  }, [Address]);
  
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
      longitude: coordinates.longitude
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
      navigation.goBack()
    }
  } catch (error: any) {
    console.log('15==', error?.response?.data.error);
    setMenu(0)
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
    const wError = validateWarehouseName(inputs.warehouse_name);
    const mobError = validatePhone(inputs.mobile_number);
    const pError = validatePinCode(inputs.pincode.length);
    setErrors({
      mobileError: mobError,
      pinError: pError,
      wError: wError,
    });

    if (mobError || pError) {
      return;
    } else if (wError) {
      scrollRef.current?.scrollTo({y: 0});
    } else {
      setMenu(1);
    }
  };
  const handleFacilitiesChange = value => {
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
    selectedItem !== null &&
    SelectedUnit !== '';

return (
  <View style={{flex: 1, backgroundColor: '#ffffff'}}>
    <Layout>
      <HeaderComponent title={t('Add warehouse')} />
      <KeyboardAvoidingView 
        style={{flex: 1}} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
      >
        <View style={{marginHorizontal: 16, flex: 1}}>
          {menu == 0 ? (
            <>
              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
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
                contentContainerStyle={{paddingBottom: 20}}
              >
                <View style={{marginBottom: 12}}>
                  <View
                    style={{
                      marginVertical: '2%',
                      borderWidth: 1,
                      borderRadius: 7,
                    }}>
                    <CustomInputText
                      txt={inputs?.warehouse_name || ''}
                      PlaceHolder={t("warehouse_name")}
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
                      txt={inputs.warehouse_id || ''}
                      PlaceHolder={t("Warehouse_ID")}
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
                        setCoordinates(markerPos)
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
                      PlaceHolder={t("Locality")}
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
                       txt={inputs.landmark || ''}
                      PlaceHolder={t("Landmark")}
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
                      PlaceHolder={t("Pin_code")}
                      txt={Address?.pincode || ''}
                      onTextChange={handleTextChange("pincode")}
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
                      PlaceHolder={t("City")}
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
                            <Text style={textStyles.bodyB4}>{t("State")}</Text>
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
                          nestedScrollEnabled={true}
                        >
                          {statesOfIndia?.map((item, index) => (
                            <TouchableOpacity
                              key={index}
                              style={{
                                width: '100%',
                                borderRadius: 8,
                                height: 50,
                                justifyContent: 'center',
                              }}
                              onPress={() => {
                                setSelectedItem(item);
                                setInputs(prevInputs => ({
                                  ...prevInputs,
                                  State: item.name,
                                }));
                                setIsClicked(false);
                              }}>
                              <Text
                                style={{
                                  fontWeight: 'bold',
                                  paddingLeft: 20,
                                  color: 'black',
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
                      PlaceHolder={t("Mobile_number")}
                      onTextChange={handleTextChange('mobile_number')}
                      keyboard="phone-pad"
                      maxLength={10}
                      txt={inputs.mobile_number || ''}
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
                        PlaceHolder={t("Total capacity")}
                        onTextChange={handleTextChange('total_capacity', true)}
                        keyboard="numeric"
                        onSubmitEditing={() => Keyboard.dismiss()}
                        txt={inputs.total_capacity || ''}
                      />
                    </View>
                    <View style={{width: '35%', position: 'relative'}}>
                      <TouchableOpacity
                        style={{
                          width: '100%',
                          borderWidth: 1,
                          borderRadius: 8,
                          paddingLeft: 12,
                          justifyContent: 'center',
                          height: 55,
                        }}
                        onPress={() => setIsClickedUnit(!isClickedUnit)}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}>
                          <View>
                            {SelectedUnit !== '' && (
                              <Text style={textStyles.bodyB4}>{t("Unit")}</Text>
                            )}
                            <Text
                              style={
                                SelectedUnit == ''
                                  ? textStyles.bodyB3
                                  : [textStyles.headingH8, {color: 'black'}]
                              }>
                              {SelectedUnit == '' ? t('Unit') : SelectedUnit}
                            </Text>
                          </View>
                          <View style={{marginRight: 12}}>
                            <DropdownArrow />
                          </View>
                        </View>
                      </TouchableOpacity>
                      
                      {isClickedUnit && (
                        <View style={styles.unitDropdown}>
                          <ScrollView
                            showsVerticalScrollIndicator={false}
                            style={{maxHeight: 150}}
                            nestedScrollEnabled={true}
                          >
                            {Unit.map((item, index) => (
                              <TouchableOpacity
                                key={index}
                                style={{
                                  width: '100%',
                                  borderRadius: 8,
                                  height: 31,
                                  marginVertical: 9,
                                  justifyContent: 'center',
                                }}
                                onPress={() => {
                                  setSelectedUnit(item.unit);
                                  setIsClickedUnit(false);
                                }}>
                                <Text
                                  style={{
                                    fontWeight: 'bold',
                                    paddingLeft: 20,
                                    color: 'black',
                                  }}>
                                  {item.unit}
                                </Text>
                              </TouchableOpacity>
                            ))}
                          </ScrollView>
                        </View>
                      )}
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
                        PlaceHolder={t("Filled capacity")}
                        onTextChange={handleTextChange('filled_capacity', true)}
                        keyboard="numeric"
                        onSubmitEditing={() => Keyboard.dismiss()}
                        txt={inputs.filled_capacity || ''}
                      />
                    </View>
                    <View style={{width: '35%', position: 'relative'}}>
                      <TouchableOpacity
                        style={{
                          width: '100%',
                          borderWidth: 1,
                          borderRadius: 8,
                          paddingLeft: 12,
                          justifyContent: 'center',
                          height: 55,
                        }}
                        onPress={() => setIsClickedUnit(!isClickedUnit)}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}>
                          <View>
                            {SelectedUnit !== '' && (
                              <Text style={textStyles.bodyB4}>{t("Unit")}</Text>
                            )}
                            <Text
                              style={
                                SelectedUnit == ''
                                  ? textStyles.bodyB3
                                  : [textStyles.headingH8, {color: 'black'}]
                              }>
                              {SelectedUnit == '' ? t('Unit') : SelectedUnit}
                            </Text>
                          </View>
                          <View style={{marginRight: 12}}>
                            <DropdownArrow />
                          </View>
                        </View>
                      </TouchableOpacity>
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
                    // disabled={!allFieldsFilled}
                  />
                </View>
              </ScrollView>
            </>
          ) : null}
          
          {menu == 1 ? (
            <>
              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <View
                  style={{
                    width: '48%',
                    height: 6,
                    borderRadius: 4,
                    backgroundColor: '#CEDAE5',
                  }}
                />
                <View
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
                {t("WDRA_facilities")}
              </Text>
              
              <ScrollView 
                style={{flex: 1}}
                showsVerticalScrollIndicator={true}
                contentContainerStyle={{paddingBottom: 20}}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    marginBottom: 17,
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <Text style={[textStyles.headingH7, {color: '#1c1c1c'}]}>
                    {t("WDRA_registered")}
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
                      {t("WDRA_certificate")}
                    </Text>
                    <Text
                      style={[
                        textStyles.bodyB3,
                        {
                          color: '#707371',
                        },
                      ]}>
                      {t("File_format")} : Pdf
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
                          {t("WDRA_certificate")}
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
                    {t("Facilities")}
                  </Text>
                  <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                    {t("Add_facilities")}
                  </Text>
                  <View style={{gap: 10}}>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                      }}>
                      <CheckBox onPress={() => handleFacilitiesChange('Security')} />
                      <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                        24 x 7 {t("security")}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                      }}>
                      <CheckBox onPress={() => handleFacilitiesChange('Cold storage')} />
                      <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                        {t("Cold_storage")}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                      }}>
                      <CheckBox onPress={() => handleFacilitiesChange('Dry storage')} />
                      <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                        {t("Dry_storage")}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                      }}>
                      <CheckBox onPress={() => handleFacilitiesChange('Bank Loan')} />
                      <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                        {t("Bank_loan")}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                      }}>
                      <CheckBox onPress={() => handleFacilitiesChange('license')} />
                      <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                        {t("license")}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                      }}>
                      <CheckBox onPress={() => handleFacilitiesChange('Logistics')} />
                      <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                        {t("Logistics")}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                      }}>
                      <CheckBox onPress={() => handleFacilitiesChange('Climate control')}/>
                      <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                        {t("Climate_control")}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                      }}>
                      <CheckBox onPress={() => handleFacilitiesChange('Fire safety')} />
                      <Text style={[textStyles.bodyB3, {color: '#1c1c1c'}]}>
                        {t("Fire_safety")}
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
                      handleAddWarehouse()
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
}

export default AddWarehouse;
const styles = StyleSheet.create({
  stateDropdown: {
    position: 'absolute',
    top: 55,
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
    position: 'absolute',
    top: 55,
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
