import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {useEffect, useState} from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import DocumentPicker from 'react-native-document-picker';
import {NativeStackScreenProps} from 'react-native-screens/lib/typescript/native-stack/types';
import {useSelector} from 'react-redux';
import Aadhar from '../../assets/Aadhar';
import ArrowUpload from '../../assets/ArrowUpload';
import Dissmiss from '../../assets/Dissmiss';
import Dropdown from '../../assets/Dropdown';
import GST from '../../assets/GST';
import PAN from '../../assets/PAN';
import ButtonWithAutoWidth from '../../components/ButtonWithAutoWidth';
import CheckBox from '../../components/CheckBox';
import CustomInputText from '../../components/CustomInputText';
import HeaderComponent from '../../components/Header';
import statesOfIndia from '../../components/State';
import textStyles from '../../components/textStyles';
import Layout from '../../layouts/layout';
import {authApi} from '../../service/api';
import {UploadKycFiles} from '../../service/fileupload';
import {IUpdateUserRequest} from '../../types/entities';
import {RootStackParamList} from '../../types/navigationTypes';
import useTranslatedStates from '../../components/State';
import { useTranslation } from 'react-i18next';
import {
  validateEmail,
  validateFirstName,
  validateLastName,
  validatePhone,
  validatePinCode,
} from '../../utils/ValidateFunctions';

interface Document {
  fileCopyUri: string | null;
  name: string;
  size: number;
  type: string;
  uri: string;
}
type SearchScreenProps = NativeStackScreenProps<RootStackParamList, 'KycOwner'>;

interface Errors {
  fnameError: string;
  lnameError: string;
  emailError: string;
  mobileError: string;
  pinError: string;
}

const KycOwner: React.FC<SearchScreenProps> = ({route, navigation}) => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isClickedContinue, setIsClickedContinue] = useState<
    boolean | undefined
  >(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const statesOfIndia = useTranslatedStates();
  const [isClicked, setIsClicked] = useState(false);
  const [kycStatus, setKycStatus] = useState<boolean | null>(null);
  const [isVisible, setIsVisible] = useState<boolean | undefined>(false);
  const [doc1, setDoc1] = useState<Document | null>(null);
  const [doc2, setDoc2] = useState<Document | null>(null);
  const [doc3, setDoc3] = useState<Document | null>(null);
  const token = useSelector(state => state.user.token);
  const [errors, setErrors] = useState<Errors>({
    fnameError: '',
    lnameError: '',
    emailError: '',
    mobileError: '',
    pinError: '',
  });
  const {t} = useTranslation();
  const [userData, setUserData] = useState<IUpdateUserRequest>({
    firstName: '',
    lastName: '',
    Address: {
      street: '',
      landmark: '',
      pincode: '',
      city: '',
      state: '',
      buildingName: '',
    },
    phone: '',
    email: '',
  });

  const formatPhone = (phone: string | number) => {
    console.log('formatPhone input:', phone);
    if (!phone) return '';
    const phoneStr = phone.toString();
    console.log('formatPhone phoneStr:', phoneStr);
    
    // If it's already a 10-digit number, add +91 prefix
    if (phoneStr.length === 10 && /^\d{10}$/.test(phoneStr)) {
      const formatted = `+91 ${phoneStr}`;
      console.log('formatPhone: 10-digit number, formatted to:', formatted);
      return formatted;
    }
    
    // Handle numbers starting with '91' and exactly 12 digits
    if (phoneStr.startsWith('91') && phoneStr.length === 12) {
      const formatted = `+91 ${phoneStr.slice(2)}`;
      console.log('formatPhone: 12-digit with 91 prefix, formatted to:', formatted);
      return formatted;
    }
    
    // Handle numbers with extra '91' prefix (e.g., '9191919429602570' -> '+91 919429602570')
    if (phoneStr.startsWith('9191') && phoneStr.length > 12) {
      const cleanedNumber = phoneStr.slice(2); // Remove first '91'
      if (cleanedNumber.startsWith('91') && cleanedNumber.length === 12) {
        const formatted = `+91 ${cleanedNumber.slice(2)}`;
        console.log('formatPhone: extra 91 prefix removed, formatted to:', formatted);
        return formatted;
      }
    }
    
    console.log('formatPhone: no formatting applied, returning:', phoneStr);
    return phoneStr;
  };

  const parsePhone = (formattedPhone: string) => {
    console.log('parsePhone input:', formattedPhone);
    let result = formattedPhone.replace(/\+91\s?/, '').replace(/\s/g, '');
    console.log('parsePhone after +91 removal:', result);
    
    // Remove all leading '91' prefixes until we get to the actual number
    while (result.startsWith('91') && result.length > 10) {
      result = result.slice(2);
      console.log('parsePhone after 91 removal:', result);
    }
    
    console.log('parsePhone final result:', result);
    return result;
  };

  const saveKycStatus = async (status: boolean) => {
    try {
      await AsyncStorage.setItem('@kyc_status_farmer', JSON.stringify(status));
      setKycStatus(status);
    } catch (e) {
      // handle error
      console.error(e);
    }
  };

  const selectDoc = async (
    setDoc: React.Dispatch<React.SetStateAction<Document | null>>,
  ) => {
    try {
      const doc = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.pdf], // You can add more types if needed
      });
      const maxSizeInBytes = 10 * 1024 * 1024; // 10 MB in bytes
      if (doc.size > maxSizeInBytes) {
        setErrorMessage('Document size exceeds the limit (10 MB)');
        return;
      } else {
        setDoc(doc as Document);
        setErrorMessage(null);
      }
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log('User cancelled the upload', err);
      } else {
        console.log(err);
      }
    }
  };

  const handleTextChange =
    (
      field: keyof IUpdateUserRequest,
      nestedField?: keyof IUpdateUserRequest['Address'],
    ) =>
    (text: string) => {
      if (field === 'phone') {
        console.log('handleTextChange - Original phone input:', text);
        const parsed = parsePhone(text);
        console.log('handleTextChange - Parsed phone:', parsed);
        // Don't add '91' prefix here since parsePhone already handles it
        text = parsed;
        console.log('handleTextChange - Final phone:', text);
      }
      setUserData(prevUserData => ({
        ...prevUserData,
        [field]: nestedField
          ? {
              ...prevUserData.Address,
              [nestedField]: text,
            }
          : text,
      }));
    };

  const handleUpdate = async () => {    
    const fnError = validateFirstName(userData.firstName);
    const lsError = validateLastName(userData.lastName);
    const emError = validateEmail(userData.email);
    const mobError = validatePhone(userData.phone);
    const pError = validatePinCode(userData.Address.pincode.length);

    setErrors({
      fnameError: fnError,
      lnameError: lsError,
      emailError: emError,
      mobileError: mobError,
      pinError: pError,
    });

    if (fnError || lsError || emError || mobError || pError) {
      return;
    }

    try {
      const updatedUser = await authApi.updateUser(userData);
      setIsClickedContinue(true);
    } catch (error) {
      console.error('Error in kyc: ', error);
    }
  };

  
  const mappingFunction = (item: {name: any; id: any}) => `${item.name}`;
  const allFieldsFilled1 =
  Object.values(userData).every(input => input !== '') &&
  selectedItem !== null;
  
  const allFieldsFilled = doc1 !== null && doc2 !== null && doc3 !== null;
  
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const user = await authApi.getUserProfile();
        console.log('API Response - Full user object:', user);
        console.log('API Response - Raw phone number:', user.phone);
        console.log('API Response - Phone type:', typeof user.phone);
        setUserData({
            firstName: user.firstName || '',
            lastName: user.lastName || '',
            Address: {
              street: user.Address?.street || '',
              landmark: user.Address?.landmark || '',
              pincode: user.Address?.pincode || '',
              city: user.Address?.city || '',
              state: user.Address?.state || '',
              buildingName: user.Address?.buildingName || '',
            },
            phone: user.phone ? parsePhone(user.phone.toString()) : '',
            email: user.email || '',
          });
        console.log('After processing - userData.phone:', userData.phone);
        } catch (error) {
          console.error('Failed to fetch user profile:', error);
        }
      };
      
      fetchUserProfile();
    }, []);
    
    const handleSubmit = async () => {
      console.log('12==',allFieldsFilled);
      if (allFieldsFilled) {
        const data = [doc1, doc2, doc3];    
        await UploadKycFiles(data, t);
      }
      navigation.navigate('Dashboard');
    };


    return (
      <Layout>
      <View style={styles.container}>
        {/* <Text>KycFarmer</Text> */}
        <HeaderComponent title={'Profile'} />
        {!isClickedContinue ? (
          // Personal details and address container
          <View style={styles.container}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginHorizontal: '5%',
              }}>
              <View
                style={{
                  width: '48%',
                  height: 6,
                  backgroundColor: '#0038FF',
                  borderRadius: 4,
                }}
              />
              <View
                style={{
                  width: '48%',
                  height: 6,
                  backgroundColor: '#CEDAE5',
                  borderRadius: 4,
                }}
              />
            </View>
            <View style={{margin: '5%'}}>
              <Text
                style={{
                  fontSize: 18,
                  lineHeight: 21.6,
                  color: '#1C1C1C',
                  fontFamily: 'Poppins-SemiBold',
                }}>
                {t("Personal_details")}
              </Text>
            </View>
            <View style={{marginHorizontal: '5%'}}>
              <Text
                style={{
                  fontSize: 14,
                  lineHeight: 21.6,
                  color: '#1C1C1C',
                  fontWeight: '400',
                  fontFamily: 'Noto Serif',
                }}>
                {t("Your_address_must_match")}
              </Text>
            </View>
            <ScrollView
              scrollEnabled={!isClicked}
              style={{width: '100%', marginTop: '3%'}}>
              <View>
                {/* <Text>KycPersonalDetail</Text> */}
                <View
                  style={{
                    marginHorizontal: '5%',
                    marginVertical: '2%',
                    borderWidth: 1,
                    borderRadius: 7,
                  }}>
                  <CustomInputText
                    PlaceHolder={t("First_Name")}
                    onTextChange={handleTextChange('firstName')}
                    txt={userData.firstName}
                  />

                  <View style={{borderTopWidth: 1, width: '100%'}} />

                  <CustomInputText
                    PlaceHolder={t("Last_Name")}
                    onTextChange={handleTextChange('lastName')}
                    txt={userData.lastName}
                  />
                </View>
                {errors.fnameError && (
                  <Text style={styles.errorText}>{errors.fnameError}</Text>
                )}
                {errors.lnameError && (
                  <Text style={styles.errorText}>{errors.lnameError}</Text>
                )}
                <View
                  style={{
                    marginHorizontal: '5%',
                    marginVertical: '2%',
                    borderWidth: 1,
                    borderRadius: 7,
                  }}>
                  <CustomInputText
                    PlaceHolder={t("Email")}
                    onTextChange={handleTextChange('email')}
                    txt={userData.email}
                  />
                </View>
                {errors.emailError && (
                  <Text style={styles.errorText}>{errors.emailError}</Text>
                )}
                <View
                  style={{
                    marginHorizontal: '5%',
                    marginVertical: '2%',
                    borderWidth: 1,
                    borderRadius: 7,
                  }}>
                  <CustomInputText
                    PlaceHolder={t("Mobile")}
                    onTextChange={handleTextChange('phone')}
                    txt={userData.phone ? formatPhone(userData.phone) : ''}
                  />
                </View>
                {errors.mobileError && (
                  <Text style={styles.errorText}>{errors.mobileError}</Text>
                )}
                <View
                  style={{
                    marginHorizontal: '5%',
                    marginVertical: '2%',
                    borderWidth: 1,
                    borderRadius: 7,
                  }}>
                  <CustomInputText
                    PlaceHolder={t("Flat no / Building name")} 
                    onTextChange={handleTextChange('Address', 'buildingName')}
                    txt={userData.Address.buildingName}
                  />
                </View>
                <View
                  style={{
                    marginHorizontal: '5%',
                    marginVertical: '2%',
                    borderWidth: 1,
                    borderRadius: 7,
                  }}>
                  <CustomInputText
                    PlaceHolder={t("Locality")}
                    onTextChange={handleTextChange('Address', 'street')}
                    txt={userData.Address.street}
                  />
                </View>
                <View
                  style={{
                    marginHorizontal: '5%',
                    marginVertical: '2%',
                    borderWidth: 1,
                    borderRadius: 7,
                  }}>
                  <CustomInputText
                    PlaceHolder={t("Landmark")}
                    onTextChange={handleTextChange('Address', 'landmark')}
                    txt={userData.Address.landmark}
                  />
                </View>
                <View
                  style={{
                    marginHorizontal: '5%',
                    marginVertical: '2%',
                    borderWidth: 1,
                    borderRadius: 7,
                    zIndex: -1,
                  }}>
                  <CustomInputText
                    PlaceHolder={t("Pin_code")}
                    onTextChange={handleTextChange('Address', 'pincode')}
                    txt={userData.Address.pincode}
                    keyboard="numeric"
                    maxLength={6}
                  />
                </View>
                {errors.pinError && (
                  <Text style={styles.errorText}>{errors.pinError}</Text>
                )}
                <View
                  style={{
                    marginHorizontal: '5%',
                    marginVertical: '2%',
                    borderWidth: 1,
                    borderRadius: 7,
                  }}>
                  <CustomInputText
                    PlaceHolder={t("City")}
                    onTextChange={handleTextChange('Address', 'city')}
                    txt={userData.Address.city}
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
                              setUserData(prevUserData => ({
                                ...prevUserData,
                                Address: {
                                  ...prevUserData.Address,
                                  state: item.name, 
                                },
                              }));
                            setIsClicked(false);
                          }}>
                          <Text
                            style={{
                              fontWeight: 'bold',
                              paddingLeft: 20,
                              color: '#696969',
                            }}>
                            {t(item.name)}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                ) : null}
                <TouchableOpacity
                  style={{
                    marginHorizontal: '5%',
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
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      height: '100%',
                      paddingHorizontal: 12,
                      position: 'absolute',
                      width: '100%',
                    }}>
                    <View>
                      {selectedItem == null ? null : (
                        <Text style={textStyles.bodyB4}>{t("State")}</Text>
                      )}
                      <Text
                        style={
                          selectedItem == null
                            ? textStyles.bodyB3
                            : [textStyles.headingH8, {color: 'black'}]
                        }>
                        {selectedItem == null
                          ? userData.Address.state
                          : mappingFunction(selectedItem)}
                      </Text>
                    </View>
                    <View style={{marginHorizontal: 10}}>
                      <Dropdown />
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
              <View
                style={{
                  marginHorizontal: '5%',
                  marginVertical: '2%',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginBottom: '7%',
                }}>
                <View style={{width: '48%', zIndex: -1}}>
                  <ButtonWithAutoWidth
                    role="iButton"
                    text={t("Cancel")}
                    borderColor="#07294B"
                    txtcolor="#07294B"
                    onPress={() => navigation.goBack()}
                  />
                </View>
                <View style={{width: '48%', zIndex: -1}}>
                  <ButtonWithAutoWidth
                    role="iButton"
                    text={t("Continue")}
                    bgcolor={!allFieldsFilled1 ? "grey" : "#0C447D"}
                    borderColor="#0C447D"
                    txtcolor={!allFieldsFilled1 ? "#000000" : "#ffffff"}
                    onPress={handleUpdate}
                    disabled={!allFieldsFilled1}
                  />
                </View>
              </View>
            </ScrollView>
          </View>
        ) : (
          // Upload document container
          <View style={styles.container}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginHorizontal: '5%',
              }}>
              <View
                style={{
                  width: '48%',
                  height: 6,
                  backgroundColor: '#CEDAE5',
                  borderRadius: 4,
                }}
              />
              <View
                style={{
                  width: '48%',
                  height: 6,
                  backgroundColor: '#0038FF',
                  borderRadius: 4,
                }}
              />
            </View>
            <View style={{margin: '5%'}}>
              <Text
                style={{
                  fontSize: 18,
                  lineHeight: 21.6,
                  color: '#1C1C1C',
                  fontFamily: 'Poppins-SemiBold',
                }}>
                {t("Upload documents")}
              </Text>
            </View>
            <ScrollView style={{height: '70%', width: '100%', marginTop: 16}}>
              {/* Aadhar card  upload container */}
              {doc1 == null ? (
                <View>
                  <View
                    style={{
                      justifyContent: 'space-evenly',
                      alignItems: 'center',
                      height: 137,
                      borderStyle: 'dashed',
                      borderWidth: 1,
                      marginHorizontal: '5%',
                      borderColor: '#86A2BE',
                      borderRadius: 8,
                      backgroundColor: '#f7f7f7',
                    }}>
                    <Text
                      style={{
                        fontWeight: '500',
                        color: 'black',
                        fontSize: 16,
                        lineHeight: 19.2,
                        fontFamily: 'Poppins-SemiBold',
                      }}>
                      {t("Aadhar_card")}
                    </Text>
                    <Text
                      style={{
                        fontWeight: '400',
                        color: '#707371',
                        fontSize: 14,
                        lineHeight: 21,
                        fontFamily: 'Noto Serif',
                      }}>
                      {t("file_format")}
                    </Text>
                    <View style={{width: '42%'}}>
                      <ButtonWithAutoWidth
                        text={t("upload")}
                        role="iButton"
                        component={() => <ArrowUpload />}
                        txtcolor="#FFFFFF"
                        bgcolor="#0C447D"
                        borderColor="#0C447D"
                        onPress={() => selectDoc(setDoc1)}
                      />
                    </View>
                  </View>
                  <View
                    style={{
                      marginHorizontal: '5%',
                      marginBottom: 16,
                      marginVertical: 8,
                    }}>
                    <Text
                      style={{
                        fontSize: 14,
                        lineHeight: 21,
                        color: errorMessage ? 'red' : '#707371',
                        fontWeight: '400',
                      }}>
                      {errorMessage
                        ? errorMessage
                        : t("File_size")}
                    </Text>
                  </View>
                </View>
              ) : (
                <View
                  style={{
                    marginHorizontal: '5%',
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
                    <Aadhar height={72} width={72} />
                    <View style={{gap: 8}}>
                      <Text
                        style={{
                          fontWeight: '500',
                          color: 'black',
                          fontSize: 16,
                          lineHeight: 19.2,
                        }}>
                        {t("aadhar")}
                      </Text>
                      <Text style={[textStyles.bodyB3, {color: '#545554'}]}>
                        {(doc1.size / 1000 / 1000).toFixed(2)}MB
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    onPress={() => setDoc1(null)}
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
              {/*PAN card upload container */}
              {doc2 == null ? (
                <View>
                  <View
                    style={{
                      justifyContent: 'space-evenly',
                      alignItems: 'center',
                      height: 137,
                      borderStyle: 'dashed',
                      borderWidth: 1,
                      marginHorizontal: '5%',
                      borderColor: '#86A2BE',
                      borderRadius: 8,
                      backgroundColor: '#f7f7f7',
                    }}>
                    <Text
                      style={{
                        fontWeight: '500',
                        color: 'black',
                        fontSize: 16,
                        lineHeight: 19.2,
                        fontFamily: 'Poppins-SemiBold',
                      }}>
                      {t("pan")}{' '}
                    </Text>
                    <Text
                      style={{
                        fontWeight: '400',
                        color: '#707371',
                        fontSize: 14,
                        lineHeight: 21,
                        fontFamily: 'Noto Serif',
                      }}>
                      {t("file_format")}
                    </Text>
                    <View style={{width: '42%'}}>
                      <ButtonWithAutoWidth
                        text={t("upload")}
                        role="iButton"
                        component={() => <ArrowUpload />}
                        txtcolor="#FFFFFF"
                        bgcolor="#0C447D"
                        borderColor="#0C447D"
                        onPress={() => selectDoc(setDoc2)}
                      />
                    </View>
                  </View>
                  <View
                    style={{
                      marginHorizontal: '5%',
                      marginBottom: 16,
                      marginVertical: 8,
                    }}>
                    <Text
                      style={{
                        fontSize: 14,
                        lineHeight: 21,
                        color: errorMessage ? 'red' : '#707371',
                        fontWeight: '400',
                      }}>
                      {errorMessage
                        ? errorMessage
                        : t("File_size")}
                    </Text>
                  </View>
                </View>
              ) : (
                <View
                  style={{
                    marginHorizontal: '5%',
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
                    <PAN height={72} width={72} />
                    <View style={{gap: 8}}>
                      <Text
                        style={{
                          fontWeight: '500',
                          color: 'black',
                          fontSize: 16,
                          lineHeight: 19.2,
                        }}>
                        {t("pan")}
                      </Text>
                      <Text style={[textStyles.bodyB3, {color: '#545554'}]}>
                        {(doc2.size / 1000 / 1000).toFixed(2)}MB
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    onPress={() => setDoc2(null)}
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
              {/*Goods and Service task (GST) upload container */}
              {doc3 == null ? (
                <View>
                  <View
                    style={{
                      justifyContent: 'space-evenly',
                      alignItems: 'center',
                      height: 137,
                      borderStyle: 'dashed',
                      borderWidth: 1,
                      marginHorizontal: '5%',
                      borderColor: '#86A2BE',
                      borderRadius: 8,
                      backgroundColor: '#f7f7f7',
                    }}>
                    <Text
                      style={{
                        fontWeight: '500',
                        color: 'black',
                        fontSize: 16,
                        lineHeight: 19.2,
                        fontFamily: 'Poppins-SemiBold',
                      }}>
                      {t("GST")}
                    </Text>
                    <Text
                      style={{
                        fontWeight: '400',
                        color: '#707371',
                        fontSize: 14,
                        lineHeight: 21,
                        fontFamily: 'Noto Serif',
                      }}>
                      {t("file_format")}
                    </Text>
                    <View style={{width: '42%'}}>
                      <ButtonWithAutoWidth
                        text={t("upload")}
                        role="iButton"
                        component={() => <ArrowUpload />}
                        txtcolor="#FFFFFF"
                        bgcolor="#0C447D"
                        borderColor="#0C447D"
                        onPress={() => selectDoc(setDoc3)}
                      />
                    </View>
                  </View>
                  <View
                    style={{
                      marginHorizontal: '5%',
                      marginBottom: 16,
                      marginVertical: 8,
                    }}>
                    <Text
                      style={{
                        fontSize: 14,
                        lineHeight: 21,
                        color: errorMessage ? 'red' : '#707371',
                        fontWeight: '400',
                      }}>
                      {errorMessage
                        ? errorMessage
                        : t("File_size")}
                    </Text>
                  </View>
                </View>
              ) : (
                <View
                  style={{
                    marginHorizontal: '5%',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 16,
                  }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      gap: 8,
                      alignItems: 'center',
                    }}>
                    <GST height={72} width={72} />
                    <View style={{gap: 8}}>
                      <Text
                        style={{
                          fontWeight: '500',
                          color: 'black',
                          fontSize: 16,
                          lineHeight: 19.2,
                        }}>
                        {t("GST")}
                      </Text>
                      <Text style={[textStyles.bodyB3, {color: '#545554'}]}>
                        {(doc3.size / 1000 / 1000).toFixed(2)}MB
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    onPress={() => setDoc3(null)}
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
              <View
                style={{
                  marginHorizontal: '5%',
                  marginBottom: 16,
                  flexDirection: 'row',
                }}>
                <CheckBox />
                <View style={{marginLeft: '2%'}}>
                  <Text style={styles.terms}>
                    {t("agree1")}
                  </Text>
                  <Text style={styles.terms}>
                    {t("agree2")}
                  </Text>
                  <Text style={styles.terms}>
                    {t("agree3")}
                  </Text>
                  <Text style={styles.terms}>
                    {t("agree4")}
                  </Text>
                </View>
              </View>
              {/* submit button */}
              <View
                style={{
                  marginHorizontal: '5%',
                  marginVertical: '2%',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginBottom: '7%',
                }}>
                <View style={{width: '48%'}}>
                  <ButtonWithAutoWidth
                    role="iButton"
                    text={t("Cancel")}
                    borderColor="#07294B"
                    txtcolor="#07294B"
                    onPress={() => setIsClickedContinue(false)}
                  />
                </View>
                <View style={{width: '48%'}}>
                  <ButtonWithAutoWidth
                    role="iButton"
                    text={t("Submit")}
                    bgcolor="#0C447D"
                    borderColor="#0C447D"
                    txtcolor="#FFFFFF"
                    onPress={handleSubmit}
                    // disabled={!allFieldsFilled}
                  />
                </View>
              </View>
            </ScrollView>
          </View>
        )}
        <Modal
          animationType="fade"
          transparent={true}
          visible={isVisible}
          onRequestClose={() => setIsVisible(false)}>
          <View
            style={{
              backgroundColor: '#5E5E5EB2',
              width: '100%',
              height: '100%',
            }}
          />
          <View style={styles.modalContainer}>
            <View style={styles.modalTitle}>
              <Text
                style={{
                  fontWeight: 'bold',
                  fontSize: 20,
                  lineHeight: 24,
                  alignItems: 'center',
                  color: '#1C1C1C',
                }}>
                {t("Select_documents")}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => setIsVisible(false)}
              style={styles.DissmissBotton}>
              <Dissmiss />
            </TouchableOpacity>
            <View style={styles.optionPosition}>
              <TouchableOpacity style={styles.option} onPress={() => {}}>
                <Text style={{fontWeight: '600'}}>Gallery</Text>
                <Text style={{fontWeight: '600'}}>Choose an existing file</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.option} onPress={() => {}}>
                <Text style={{fontWeight: '600'}}>Camera</Text>
                <Text style={{fontWeight: '600'}}>Take a picture</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </Layout>
  );
};

export default KycOwner;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  DissmissBotton: {
    // backgroundColor: 'pink',
    position: 'absolute',
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    right: 24,
    top: 24,
  },
  modalContainer: {
    width: 312,
    height: 232,
    top: 257,
    left: 24,
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    // alignItems: 'center',
    position: 'absolute',
  },
  modalTitle: {
    position: 'absolute',
    width: 181,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    left: 65,
    top: 24,
  },
  optionPosition: {
    top: 70,
    marginHorizontal: '10%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  option: {
    width: '100%',
    borderRadius: 8,
    height: 55,
    justifyContent: 'center',
    // backgroundColor: 'pink',
  },
  terms: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
  },

  ScrollView: {
    backgroundColor: 'white',
    // width: '100%',
    marginHorizontal: '5%',
    zIndex: 2,
    position: 'absolute',
    top: -300,
    // left: '5%',
    height: 300,
    borderWidth: 0.5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 5, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  errorText: {
    color: '#CC0000',
    fontFamily: 'NotoSerif-Regular',
    marginLeft: 20,
    fontSize: 12,
    marginHorizontal: '5%',
  },
});
