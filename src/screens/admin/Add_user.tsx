import {useEffect, useState} from 'react';
import {StyleSheet, Text, View, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView} from 'react-native';
import {NativeStackScreenProps} from 'react-native-screens/lib/typescript/native-stack/types';
import Toast from 'react-native-toast-message';
import CustomButton from '../../components/CustomButton';
import DropdownInput from '../../components/customDropdown';
import CustomInputText from '../../components/CustomInputText';
import HeaderComponent from '../../components/Header';
import PasswordInput from '../../components/PasswordInput';
import {addPledge, getAllBanks} from '../../service/api';
import {RootStackParamList} from '../../types/navigationTypes';
import {validateEmail, validateFullName} from '../../utils/ValidateFunctions';
import { useTranslation } from 'react-i18next';

type AddBankScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Add Manager'
>;

interface Errors {
  nameError: string;
  emailError: string;
}

const Status = ['Active', 'Inactive'];
const Bank_type = ['Commercial', 'Cooperative', 'Central'];

const AddUser: React.FC<AddBankScreenProps> = ({navigation}) => {
  const [status, setStatus] = useState('');
  const [banks, setBanks] = useState([]);
  const [selectedbank, setSelectedBank] = useState('');
  const [inputs1, setInputs1] = useState<{[key: string]: string}>({
    username: '',
    email: '',
    password: '',
  });
  const { t, i18n } = useTranslation();

  const [errors, setErrors] = useState<Errors>({
    nameError: '',
    emailError: '',
  });
  const allFieldsFilled1 = Object.values(inputs1).every(input => input !== '');

  const handleTextChange1 = (key: string) => (text: string) => {
    setInputs1(prevInputs => ({
      ...prevInputs,
      [key]: text,
    }));
  };

  const handleAddManager = async () => {
    const nError = validateFullName(inputs1.username);
    const emailError = validateEmail(inputs1.email);

    setErrors({
      nameError: t(nError),
      emailError: t(emailError),
    });

    if (nError || emailError) {
      return;
    }
    try {
      console.log(inputs1, 100);
      const response = await addPledge(inputs1, selectedbank[0]);
      //console.log(response, 100);
      if (response.data) {
        console.log('Manager data : ', response.data);
        Toast.show({
          text1: t('Bank user added successfully'),
        });
        navigation.goBack();
        getData();
      }
    } catch (error: any) {
      Toast.show({
        type: 'error',
        text1: t('Oops! Something went wrong'),
        text2: error.response.data.error,
      });
      console.log(error.response.data);
    }
  };

 const fetchdata = async()=>{
  const response = await getAllBanks();
  // Sort by latest (newest createdAt first)
  const sortedBanks = response.data.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  setBanks(sortedBanks);
 }

  useEffect(() => {
    fetchdata();
  }, []);


  return (
    <SafeAreaView style={{ marginHorizontal: 16, flex: 1 }}>
      <HeaderComponent title={'Add Bank User'} backgroundColor="#f2f2f2" />
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
      >
        <ScrollView 
          style={{ flex: 1 }} 
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={{ flex: 1 }}>
      <View
        style={{ marginVertical: '2%', borderRadius: 7, zIndex: 10 }}>
        <View style={{ zIndex: 30 }}>
          {/* {  console.log(banks.map((bank) => bank))} */}
        <DropdownInput label="Bank name" placeholder="Bank Name" items={banks.map((bank)=>[bank?._id, `${bank.bankName} - ${bank?.ifscCode}`])} selectedValue={selectedbank[1]} setSelectedValue={setSelectedBank}/>
      </View>
      </View>
      <View style={{marginVertical: '2%', borderWidth: 1, borderRadius: 7}}>
        <CustomInputText
          PlaceHolder="Name"
          onTextChange={handleTextChange1('username')}
        />
      </View>
      {errors.nameError && (
        <Text style={styles.errorText}>{errors.nameError}</Text>
      )}
      <View style={{marginVertical: '2%', borderWidth: 1, borderRadius: 7}}>
        <CustomInputText
          PlaceHolder="Email"
          onTextChange={handleTextChange1('email')}
        />
      </View>
      {errors.emailError && (
        <Text style={styles.errorText}>{errors.emailError}</Text>
      )}
      <View style={{marginVertical: '2%', borderRadius: 7}}>
        <PasswordInput onTextChange={handleTextChange1('password')} />
      </View>
      <View style={{marginVertical: '2%', zIndex: 8 }}>
      <View style={{ zIndex: 20 }}>
        <DropdownInput
          label="Status"
          placeholder="Status"
          items={Status}
          selectedValue={status}
          setSelectedValue={setStatus}
        />
        </View>
      </View>
      <CustomButton
        text="Add Bank User"
        txtcolor="#FFFFFF"
        bgcolor="#0C447D"
        borderColor="#0C447D"
        role="iButton"
        onPress={() => {
          handleAddManager();
        }}
        disabled={!allFieldsFilled1}
      />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

export default AddUser;

const styles = StyleSheet.create({
  errorText: {
    color: '#CC0000',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 12,
  },
});
