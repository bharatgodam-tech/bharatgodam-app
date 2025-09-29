import { NavigationProp, useNavigation } from '@react-navigation/native';
import { AxiosError } from 'axios';
import React, { useEffect, useState } from 'react';
import {
  Dimensions,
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
import MapComponent, { Address } from '../../components/MapComponent';
import useTranslatedStates from '../../components/State';
import textStyles from '../../components/textStyles';
import Layout from '../../layouts/layout';
import { addWarehousebyAdmin, checkEmailExists } from '../../service/api';
import { Warehouse } from '../../types/entities';
import {
  validatePhone,
  validatePinCode,
  validateWarehouseName,
} from '../../utils/ValidateFunctions';
import { t } from 'i18next';
import { useTranslation } from 'react-i18next';

const { width, height } = Dimensions.get('window');

interface Document {
  fileCopyUri: string | null;
  name: string;
  size: number;
  type: string;
  uri: string;
}

interface Errors {
  whnameError: string;
  mobileError: string;
  pinError: string;
  capacityError: string;
  emailError: string;
}

const AddWarehouse = ({ route }) => {
  const statesOfIndia = useTranslatedStates();
  const data = route.params ? route.params.data : [];
  // console.log(data, 44);
  const { t } = useTranslation();

  // Separate state for each unit dropdown
  const [isClickedTotalCapacityUnit, setIsClickedTotalCapacityUnit] = useState<boolean>(false);
  const [isClickedFilledCapacityUnit, setIsClickedFilledCapacityUnit] = useState<boolean>(false);
  const [SelectedTotalCapacityUnit, setSelectedTotalCapacityUnit] = useState<string>('');
  const [isClicked, setIsClicked] = useState<boolean | undefined>(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [menu, setMenu] = useState<number>(0);
  const [doc3, setDoc3] = useState<Document | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [Address, setAddress] = useState<Address | null | undefined>(null);
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();
  const [warehouseId, setWarehouseId] = useState<string>('');
  const mappingFunction = (item: { name: any; id: any }) => `${item.name}`;
  const [coordinates, setCoordinates] = useState({
      latitude: 0,
      longitude: 0
  })
  const [inputs, setInputs] = useState<{ [key: string]: string | number }>({
    warehouse_name: '',
    warehouse_id: '',
    locality_area: '',
    pincode: '',
    city: '',
    mobile_number: '',
    total_capacity: '',
    filled_capacity: '',
          latitude: '',
      longitude: ''
  });
  const [inputs1, setInputs1] = useState<{ [key: string]: string }>({
    managerName: '',
    email: '',
    password: '',
  });
  const [WDRARegister, setWDRARegister] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [errors, setErrors] = useState<Errors>({
    whnameError: '',
    mobileError: '',
    pinError: '',
    capacityError: '',
    emailError: '',
  });
  const [SelectedFilledCapacityUnit, setSelectedFilledCapacityUnit] = useState<string>('');

  const toggleSwitch = () => setWDRARegister(previousState => !previousState);

  const Unit = [{ unit: 'MT' }, { unit: 'QT' }];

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
      console.log('Selected document:', doc);
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log('User cancelled the upload', err);
      } else {
        console.error('Document selection failed:', err);
        setErrorMessage('An error occurred while selecting the document');
      }
    }
  };

  const handleSelectDoc = () => {
    selectDoc(setSelectedDoc, setErrorMessage);
  };

  // Wrap validation functions to handle string | number
  const validatePhoneWrapper = (value: string | number) => validatePhone(String(value));
  const validatePinCodeWrapper = (value: string | number) => validatePinCode(String(value).length);

  // Adjust handleTextChange to accept optional numeric flag
  const handleTextChange = (key: string, isNumeric: boolean = false) => (text: string) => {
    setInputs(prevInputs => ({
      ...prevInputs,
      [key]: isNumeric ? String(Number(text)) : text,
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
        state: Address.State,
        latitude: coordinates.latitude,
        longitude: coordinates.longitude
      }));
      const stateItem = statesOfIndia.find(item => item.name === Address.State);
      if (stateItem) {
        setSelectedItem(stateItem);
      }
    }
  }, [Address, coordinates]);

  const handleValidationsandMovetoNextMenu = async (inputs: { [key: string]: string | number }) => {

        console.log(JSON.stringify(inputs))
        console.log('inputs')

    var emailError;
    // const checkEmail = async (email: string) => {
    //   try {
    //     const response = await checkEmailExists(email);
    //     if (JSON.stringify(response.data.error.toLowerCase().includes('not'))) {
    //       console.log('Email does not exist.');
    //     } else {
    //       console.log('Email exists.');
    //     }
    //   } catch (err: any) {
    //     console.error('Error:', err.response?.data?.error || err.message || 'Something went wrong');
    //   }
    // };

    // checkEmail('vaidehihari@gmail.com').catch(console.error);

    const validateEmail = async (email: string): Promise<string> => {
      try {
        
        const response = await checkEmailExists(email);
        console.log(JSON.stringify(response.data));
          if (JSON.stringify(response.data).toLowerCase().includes('not')) {
            return 'Email does not exist.'; // or any appropriate error message
          } else {
            return '';
          }
      } catch (err: any) {
        return err.response?.data?.error || err.message || 'Oops! Something went wrong';
      }
    };

    const wError = validateWarehouseName(inputs.warehouse_name);
    const mobError = validatePhoneWrapper(inputs.mobile_number);
    const pError = validatePinCodeWrapper(inputs.pincode);
    emailError = await validateEmail(inputs.email);

    // console.log(emailError)

    var capaError;
    // console.log(inputs.total_capacity, inputs.filled_capacity)
    if (parseInt(inputs.total_capacity) < parseInt(inputs.filled_capacity) || parseInt(inputs.total_capacity) == 0) {
      capaError = t('The filled capacity must be less than the total capacity.');
    }

    setErrors({
      whnameError: t(wError),
      mobileError: t(mobError),
      pinError: t(pError),
      capacityError: t(capaError),
      emailError: t(emailError || '')
    });


    if (wError || mobError || pError || capaError || emailError) {
      // console.log('asd')
      return;
    }


    
    setMenu(1);
  }

  const handleAddWarehouse = async (inputs: { [key: string]: string | number }) => {
    const wError = validateWarehouseName(inputs.warehouse_name);
    const mobError = validatePhone(inputs.mobile_number);
    const pError = validatePinCode(inputs.pincode.length);
    var capaError;
    if (inputs.total_capacity < inputs.filled_capacity) {
      capaError = t('The filled capacity must be less than the total capacity.');
    }

    setErrors({
      whnameError: t(wError),
      mobileError: t(mobError),
      pinError: t(pError),
      capacityError: t(capaError),
    });

    if (wError || mobError || pError) {
      return;
    }

    console.log(inputs);
    try {

      const response = await addWarehousebyAdmin(inputs);
      // console.log(response.data, 100);
      if (response.data) {
        Toast.show({
          text1: t('Success!'),
          text2: t('Warehouse_added'),
        });
        console.log('Added_Warehouse : ', response.data.data);
        setWarehouseId((response.data.data as Warehouse)._id);
        navigation.navigate('Warehouses');
      }
    } catch (error: any) {
      console.error(error);
      if (error instanceof AxiosError) {
        console.log(error?.response?.data.error);
        Toast.show({
          type: 'error',
          text1: `${t('Error')}!`,
          text2: error?.response?.data.error,
        });
        //setErrorMessage(error?.response?.data.error);
      } else {
        console.error(error);
        Toast.show({
          text1: `${t('Error')}!`,
          text2: t('An error occurred'),
        });
        //setErrorMessage("An error occurred");
      }
    }
  };

  const handleNavigation = () => {
    const temp = data;
    temp.push(inputs);
    navigation.goBack();
  };

  const allFieldsFilled =
    // Object.values(inputs).every(input => input !== '') &&
    inputs.warehouse_name !== '' &&
    inputs.warehouse_id !== '' &&
    inputs.locality_area !== '' &&
    inputs.pincode !== '' &&
    inputs.city !== '' &&
    inputs.mobile_number !== '' &&
    selectedItem !== null &&
    SelectedTotalCapacityUnit !== '';

  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <Layout>
        <HeaderComponent title={'Add warehouse'} />
        <KeyboardAvoidingView 
          style={{ flex: 1 }} 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
        >
          <View style={{ marginHorizontal: 16, flex: 1 }}>
          {menu == 0 ? (
            <>
              <View
                style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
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
                  { color: '#1c1c1c', marginTop: 24, marginBottom: 6 },
                ]}>
                {t("User_details")}
              </Text>
              <View
                style={{
                  marginVertical: '2%',
                  //marginBottom: 10,
                  borderWidth: 1,
                  borderRadius: 7,
                }}>
                <CustomInputText
                  PlaceHolder="Email"
                  onTextChange={handleTextChange('email')}
                />
              </View>
              {errors.emailError && (
                      <Text style={styles.errorText}>{errors.emailError}</Text>
                    )}
              <Text
                style={[
                  textStyles.headingH6_5,
                  { color: '#1c1c1c', marginTop: 24, marginBottom: 6 },
                ]}>
                {t('Warehouse details')}
              </Text>

              <ScrollView 
                scrollEnabled={!isClicked}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{ paddingBottom: 20 }}
              >
                  <View style={{ marginBottom: 12 }}>
                    <View
                      style={{
                        marginVertical: '2%',
                        borderWidth: 1,
                        borderRadius: 7,
                      }}>
                      <CustomInputText
                        PlaceHolder={t("warehouse_name")}
                        onTextChange={handleTextChange('warehouse_name')}
                      />
                    </View>
                    {errors.whnameError && (
                      <Text style={styles.errorText}>{errors.whnameError}</Text>
                    )}
                    <View
                      style={{
                        marginVertical: '2%',
                        borderWidth: 1,
                        borderRadius: 7,
                      }}>
                      <CustomInputText
                        PlaceHolder={t("Warehouse_ID")}
                        onTextChange={handleTextChange('warehouse_id')}
                      />
                    </View>

                    <View
                      style={{
                        marginVertical: '2%',
                        height: 250,
                        zIndex: 1,
                        borderWidth: 1,
                        borderRadius: 7,
                      }}>
                      <MapComponent
                        onAddressSelected={(address: Address | undefined, markerPos?: { latitude: number; longitude: number }) => {
                        if (address) {
                          setAddress(address);
                          if (markerPos) {
                            setCoordinates(markerPos);
                          }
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
                      <CustomInputText PlaceHolder={t("Landmark")} />
                    </View>
                    <View
                      style={{
                        marginVertical: '2%',
                        borderWidth: 1,
                        borderRadius: 7,
                        zIndex: -1,
                      }}>
                      <CustomInputText
                        PlaceHolder={t("Pin_code")}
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
                        PlaceHolder="City"
                        txt={Address?.city || ''}
                        onTextChange={handleTextChange('city')}
                      />
                    </View>
                    {isClicked ? (
                      <View>
                        <ScrollView
                          showsVerticalScrollIndicator={false}
                          style={styles.ScrollView}>
                          {statesOfIndia.map((item, index) => (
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
                    ) : null}
                    <TouchableOpacity
                      style={{
                        width: '100%',
                        marginVertical: '2%',
                        height: 55,
                        justifyContent: 'center',
                        borderWidth: 1,
                        borderRadius: 7,
                      }}
                      onPress={() => {
                        setIsClicked(!isClicked);
                      }}>
                      <View
                        style={{
                          height: '100%',
                          justifyContent: 'space-evenly',
                          paddingHorizontal: 12,
                          position: 'absolute',
                        }}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            width: '100%',
                          }}>
                          <View>
                            {selectedItem == null ? null : (
                              <Text style={textStyles.bodyB4}>{t('State')}</Text>
                            )}
                            <Text
                              style={
                                selectedItem == null
                                  ? textStyles.bodyB3
                                  : [textStyles.headingH8, { color: 'black' }]
                              }>
                              {selectedItem == null
                                ? t('State')
                                : mappingFunction(selectedItem)}
                            </Text>
                          </View>
                          <DropdownArrow />
                        </View>
                      </View>
                    </TouchableOpacity>
                    <View
                      style={{
                        marginVertical: '2%',
                        borderWidth: 1,
                        borderRadius: 7,
                      }}>
                      <CustomInputText
                        PlaceHolder="Mobile number"
                        onTextChange={handleTextChange('mobile_number')}
                        keyboard="phone-pad"
                        maxLength={10}
                      />
                    </View>
                    {errors.mobileError && (
                      <Text style={styles.errorText}>{errors.mobileError}</Text>
                    )}
                    <View
                      style={{
                        marginVertical: '2%',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}>
                      <View
                        style={{ width: '60%', borderWidth: 1, borderRadius: 7 }}>
                        <CustomInputText
                          PlaceHolder="Total capacity"
                          onTextChange={handleTextChange('total_capacity', true)}
                          keyboard="numeric"
                        />
                      </View>
                      <TouchableOpacity
                        style={{
                          width: '35%',
                          borderWidth: 1,
                          borderRadius: 8,
                          paddingLeft: 12,
                          justifyContent: 'center',
                        }}
                        onPress={() => setIsClickedTotalCapacityUnit(!isClickedTotalCapacityUnit)}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}>
                          <View>
                            {SelectedTotalCapacityUnit == '' ? null : (
                              <Text style={textStyles.bodyB4}>{t("Unit")}</Text>
                            )}
                            <Text
                              style={
                                SelectedTotalCapacityUnit == ''
                                  ? textStyles.bodyB3
                                  : [textStyles.headingH8, { color: 'black' }]
                              }>
                              {SelectedTotalCapacityUnit == '' ? t('Unit') : SelectedTotalCapacityUnit}
                            </Text>
                          </View>
                          <View style={{ marginRight: 12 }}>
                            <DropdownArrow />
                          </View>
                        </View>
                      </TouchableOpacity>
                    </View>
                    {isClickedTotalCapacityUnit ? (
                      <ScrollView
                        showsVerticalScrollIndicator={false}
                        style={styles.UnitScrollView}>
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
                              setSelectedTotalCapacityUnit(item.unit);
                              setIsClickedTotalCapacityUnit(false);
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
                    ) : null}
                    <View
                      style={{
                        marginVertical: '2%',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}>
                      <View
                        style={{ width: '60%', borderWidth: 1, borderRadius: 7 }}>
                        <CustomInputText
                          PlaceHolder="Filled capacity"
                          onTextChange={handleTextChange('filled_capacity', true)}
                          keyboard="numeric"
                        />
                      </View>
                      <TouchableOpacity
                        style={{
                          width: '35%',
                          borderWidth: 1,
                          borderRadius: 8,
                          paddingLeft: 12,
                          justifyContent: 'center',
                        }}
                        onPress={() => setIsClickedFilledCapacityUnit(!isClickedFilledCapacityUnit)}>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}>
                          <View>
                            {SelectedFilledCapacityUnit == '' ? null : (
                              <Text style={textStyles.bodyB4}>{t('Unit')}</Text>
                            )}
                            <Text
                              style={
                                SelectedFilledCapacityUnit == ''
                                  ? textStyles.bodyB3
                                  : [textStyles.headingH8, { color: 'black' }]
                              }>
                              {SelectedFilledCapacityUnit == '' ? t('Unit') : SelectedFilledCapacityUnit}
                            </Text>
                          </View>
                          <View style={{ marginRight: 12 }}>
                            <DropdownArrow />
                          </View>
                        </View>
                      </TouchableOpacity>
                    </View>
                    {isClickedFilledCapacityUnit ? (
                      <ScrollView
                        showsVerticalScrollIndicator={false}
                        style={styles.UnitScrollView}>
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
                              setSelectedFilledCapacityUnit(item.unit);
                              setIsClickedFilledCapacityUnit(false);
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
                    ) : null}
                  </View>

                  <CustomButton
                    text={t("save_countinue")}
                    txtcolor="#FFFFFF"
                    bgcolor="#0C447D"
                    borderColor="#0C447D"
                    role="iButton"
                    onPress={() => {
                      handleValidationsandMovetoNextMenu(inputs);
                      // setMenu(1);
                    }}

                  // onPress={() => handleAddWarehouse(inputs)}
                  // disabled={!allFieldsFilled}
                  />

                  <View style={{ marginBottom: 12 }} />
                </ScrollView>
              </>
            ) : (
              <></>
            )}
          {menu == 1 ? (
            <>
              <ScrollView 
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{ paddingBottom: 20 }}
              >
                <View
                  style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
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
                  {/* <View
                  style={{
                    width: 100,
                    height: 6,
                    borderRadius: 4,
                    backgroundColor: '#CEDAE5',
                  }}></View> */}
                </View>
                <Text
                  style={[
                    textStyles.headingH6_5,
                    { color: '#1c1c1c', marginTop: 24, marginBottom: 16 },
                  ]}>
                  {t("WDRA_facilities")}
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    marginBottom: 17,
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}>
                  <Text style={[textStyles.headingH7, { color: '#1c1c1c' }]}>
                    {t("WDRA_registered")}
                  </Text>
                  <Switch
                    value={WDRARegister}
                    onValueChange={toggleSwitch}
                    trackColor={{ false: '#E6E6E6', true: '#E6E6E6' }}
                    thumbColor={WDRARegister ? '#0C447D' : '#707371'}
                  />
                </View>
                {selectedDoc == null ? (
                  <View
                    style={{
                      alignItems: 'center',
                      // height: 137,
                      gap: 12,
                      paddingHorizontal: 12,
                      paddingVertical: 26,
                      borderStyle: 'dashed',
                      borderWidth: 1,
                      borderColor: '#86A2BE',
                      borderRadius: 8,
                      backgroundColor: '#F7F7F7',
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
                      {t('File format : Pdf')}
                    </Text>
                    <View style={{ width: '42%' }}>
                      <ButtonWithAutoWidth
                        text={t("upload")}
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
                      // marginHorizontal: '5%',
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
                      {/* <Image
                        source={require('../../assets/images/wdra.png')}
                        style={{width: 72, height: 72, borderRadius: 8}}
                        resizeMode="contain"
                      /> */}
                      <WDRA height={72} width={72} />
                      <View style={{ gap: 8 }}>
                        <Text
                          style={{
                            fontWeight: '500',
                            color: 'black',
                            fontSize: 16,
                            lineHeight: 19.2,
                          }}>
                          {t("WDRA_certificate")}
                        </Text>
                        {/* <Text style={[textStyles.bodyB3, {color: '#545554'}]}>
                          {(selectedDoc.size / 1000 / 1000).toFixed(2)}MB
                        </Text> */}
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
                <View style={{ gap: 8, marginVertical: 16 }}>
                  <Text style={[textStyles.headingH7, { color: '#1c1c1c' }]}>
                    {t("Facilities")}
                  </Text>
                  <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                    {t("Add_facilities")}
                  </Text>
                  <View style={{ gap: 10 }}>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                      }}>
                      <CheckBox />
                      <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                        {t('24 x 7 security')}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                      }}>
                      <CheckBox />
                      <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                        {t("Cold_storage")}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                      }}>
                      <CheckBox />
                      <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                        {t("Dry_storage")}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                      }}>
                      <CheckBox />
                      <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                        {t("Bank_loan")}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                      }}>
                      <CheckBox />
                      <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                        {t('license')}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                      }}>
                      <CheckBox />
                      <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                        {t("Logistics")}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                      }}>
                      <CheckBox />
                      <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                        {t("Climate_control")}
                      </Text>
                    </View>
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                      }}>
                      <CheckBox />
                      <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                        {t("Fire_safety")}
                      </Text>
                    </View>
                  </View>
                </View>
                <CustomButton
                  text={t("save_countinue")}
                  txtcolor="#FFFFFF"
                  bgcolor="#0C447D"
                  borderColor="#0C447D"
                  role="iButton"
                  onPress={() => handleAddWarehouse(inputs)}
                // onPress={() => {
                //   setMenu(0);
                //   handleNavigation();
                // }}
                />
              </ScrollView>
            </>
          ) : (
            <></>
          )}
        </View>
        </KeyboardAvoidingView>

        {/* <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <TouchableOpacity onPress={() => setMenu(0)}>
            <Text>back</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setMenu(1)}>
            <Text>next</Text>
          </TouchableOpacity>
        </View> */}

      </Layout>
    </View>
  );
};

export default AddWarehouse;

const styles = StyleSheet.create({
  ScrollView: {
    backgroundColor: 'white',
    width: '100%',
    zIndex: 100,
    position: 'absolute',
    top: -300,
    // left: '5%',
    height: 300,
    borderWidth: 0.6
    ,
    // borderColor: 'red', // Debug border
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 5, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  UnitScrollView: {
    backgroundColor: 'white',
    width: '35%',
    zIndex: 1,
    position: 'absolute',
    top: '86%',
    left: '65%',
    height: 'auto',
    borderWidth: 0.5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 5, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  errorText: {
    color: '#CC0000',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 12,
  },
});
