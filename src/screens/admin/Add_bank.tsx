import { StyleSheet, View } from "react-native"
import { Text } from "react-native";
import textStyles from "../../components/textStyles";
import CustomInputText from "../../components/CustomInputText";
import CustomButton from "../../components/CustomButton";
import { useState } from "react";
import PasswordInput from "../../components/PasswordInput";
import { warehouseApi } from "../../service/api";
import { NativeStackScreenProps } from "react-native-screens/lib/typescript/native-stack/types";
import { RootStackParamList } from "../../types/navigationTypes";
import HeaderComponent from "../../components/Header";
import { validateEmail, validateFullName } from "../../utils/ValidateFunctions";
import DropdownInput from "../../components/customDropdown";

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

const AddBank: React.FC<AddBankScreenProps> = ({ navigation }) => {

  const [type,setType] = useState("");
  const [status,setStatus] = useState("");
  const [name,setName] = useState("");
  const [code,setCode] = useState("");
  const [ifsc,setIfsc] = useState("")
  const [inputs1, setInputs1] = useState<{ [key: string]: string }>({
    managerName: "",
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
    const nError = validateFullName(inputs1.managerName);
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
      const response = await warehouseApi.addWarehouseManager(inputs1);
      console.log(response, 100);
      if (response.data) {
        console.log("Manager data : ", response.data);
        navigation.navigate('Warehouse');
      }
    } catch (error: any) {
      console.error(error);
    }
  };

  // const handleNavigation = () => {
  //   navigation.navigate('Warehouse');
  // };

  return (
    <View style={{ marginHorizontal: 16, flex: 1 }}>
      <HeaderComponent title={'Add Bank'} />
      <View
        style={{ marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
        <CustomInputText
          PlaceHolder="Bank name"
          onTextChange={setName}
        />
      </View>
      {errors.nameError && (
        <Text style={styles.errorText}>{errors.nameError}</Text>
      )}
      <View
        style={{ marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
        <CustomInputText
          PlaceHolder="Bank Code"
          onTextChange={setCode}
        />
      </View>
      {errors.emailError && (
        <Text style={styles.errorText}>{errors.emailError}</Text>
      )}
      <View
        style={{ marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
        <CustomInputText
          PlaceHolder="IFSC code"
          onTextChange={setIfsc}
        />
      </View>
      <View style={{ marginVertical: '2%',  borderRadius: 7 }}>
      <DropdownInput label="Bank Type" placeholder="Bank Type" items={Bank_type} selectedValue={type} setSelectedValue={setType }/>
      </View>
      <View style={{ marginVertical: '2%',  borderRadius: 7 }}>
      <DropdownInput label="Status" placeholder="Status" items={Status} selectedValue={status} setSelectedValue={setStatus}/>
      </View>
      
      
      <CustomButton
        text="Add Bank"
        txtcolor="#FFFFFF"
        bgcolor="#0C447D"
        borderColor="#0C447D"
        role="iButton"
        // onPress={() => {
        //   handleAddManager();
        // }}
        disabled={!allFieldsFilled1}
      />
    </View>
  )
}

export default AddBank

const styles = StyleSheet.create({
  errorText: {
    color: '#CC0000',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 12,
  },
});

