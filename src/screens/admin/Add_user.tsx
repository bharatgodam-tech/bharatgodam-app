import { SafeAreaView, StyleSheet, View } from "react-native"
import { Text } from "react-native";
import textStyles from "../../components/textStyles";
import CustomInputText from "../../components/CustomInputText";
import CustomButton from "../../components/CustomButton";
import { useEffect, useState } from "react";
import PasswordInput from "../../components/PasswordInput";
import { addPledge, getAllBanks, warehouseApi } from "../../service/api";
import { NativeStackScreenProps } from "react-native-screens/lib/typescript/native-stack/types";
import { RootStackParamList } from "../../types/navigationTypes";
import HeaderComponent from "../../components/Header";
import { validateEmail, validateFullName } from "../../utils/ValidateFunctions";
import DropdownInput from "../../components/customDropdown";
import Toast from "react-native-toast-message";

type AddBankScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Add Manager'
>;

interface Errors {
  nameError: string;
  emailError: string;
}

const Status = ["Active","Inactive"];
const Bank_type = ["Commercial","Cooperative","Central"]

const AddUser: React.FC<AddBankScreenProps> = ({ navigation }) => {

  const [status,setStatus] = useState("");
  const [banks,setBanks] = useState([]);
  const [selectedbank,setSelectedBank] = useState('');
  const [inputs1, setInputs1] = useState<{ [key: string]: string }>({
    username: "",
    email: "",
    password: ""
  })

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
      nameError: nError,
      emailError: emailError,
    });

    if (nError || emailError) {
      return;
    }
    try {
      console.log(inputs1, 100);
      const response = await addPledge(inputs1,selectedbank[0]);
      //console.log(response, 100);
      if (response.data) {
        console.log("Manager data : ", response.data);
        Toast.show({
          text1: "Bank user added successfully",
        })
        navigation.goBack();
        getData();
      }
    } catch (error: any) {
      Toast.show({
        type:'error',
        text1:'Oops! Something went wrong',
        text2: error.response.data.error
      })
      console.log(error.response.data);
    }
  };

 const fetchdata = async()=>{
  const response = await getAllBanks();
  // console.log(response.data.data);
  setBanks(response.data.data)
 }

 useEffect(()=>{
  fetchdata();
 },[])

  // const handleNavigation = () => {
  //   navigation.navigate('Warehouse');
  // };

  return (
    <SafeAreaView style={{ marginHorizontal: 16, flex: 1 }}>
      <HeaderComponent title={'Add Bank User'} />
      <View
        style={{ marginVertical: '2%', borderRadius: 7 }}>
          {/* {  console.log(banks.map((bank) => bank))} */}
        <DropdownInput label="Bank name" placeholder="Bank Name" items={banks.map((bank)=>[bank?._id, `${bank.bankName} - ${bank?.ifscCode}`])} selectedValue={selectedbank[1]} setSelectedValue={setSelectedBank}/>
      </View>
      <View
        style={{ marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
        <CustomInputText
          PlaceHolder="Name"
          onTextChange={handleTextChange1('username')}
        />
      </View>
      {errors.nameError && (
        <Text style={styles.errorText}>{errors.nameError}</Text>
      )}
      <View
        style={{ marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
        <CustomInputText
          PlaceHolder="Email"
          onTextChange={handleTextChange1('email')}
        />
      </View>
      {errors.emailError && (
        <Text style={styles.errorText}>{errors.emailError}</Text>
      )}
      <View
        style={{ marginVertical: '2%',  borderRadius: 7 }}>
        <PasswordInput onTextChange={handleTextChange1('password')}/>
      </View>
       <View style={{marginVertical:'2%', zIndex:1}}>
      <DropdownInput label="Status" placeholder="Status" items={Status} selectedValue={status} setSelectedValue={setStatus}/>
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
    </SafeAreaView>
  )
}

export default AddUser

const styles = StyleSheet.create({
  errorText: {
    color: '#CC0000',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 12,
  },
});

