import { StyleSheet, View } from "react-native";
import { Text } from "react-native";
import CustomInputText from "../../components/CustomInputText";
import CustomButton from "../../components/CustomButton";
import { useState } from "react";
import { addBankbyAdmin } from "../../service/api";
import HeaderComponent from "../../components/Header";
import DropdownInput from "../../components/customDropdown";

const Status = ["Active", "Inactive"];
const Bank_type = ["Commercial", "Cooperative", "Central"];

const AddBank: React.FC<AddBankScreenProps> = ({ navigation }) => {
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [name, setName] = useState("");
  const [ifsc, setIfsc] = useState("");

  const [errors, setErrors] = useState({
    nameError: "",
    ifscError: "",
  });

  // Validate inputs
  const validateInputs = () => {
    let isValid = true;
    let tempErrors = {
      nameError: "",
      ifscError: "",
    };

    // Validate Bank Name
    if (name.trim() === "") {
      tempErrors.nameError = "Bank name is required";
      isValid = false;
    }

    // Validate IFSC Code
    if (ifsc.trim() === "") {
      tempErrors.ifscError = "IFSC code is required";
      isValid = false;
    } else if (!/^[A-Za-z]{4}\d{7}$/.test(ifsc)) {
      tempErrors.ifscError = "Invalid IFSC code format";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleAddBank = async () => {
    if (!validateInputs()) {
      return;
    }

    try {
      const response = await addBankbyAdmin(name, status);
      if (response.data) {
        console.log("Bank data : ", response.data);
        // navigation.goBack();
      }
    } catch (error: any) {
      console.error('Add Bank error:', error.response.data.error);
    }
  };

  return (
    <View style={{ marginHorizontal: 16, flex: 1 }}>
      <HeaderComponent title={'Add Bank'} />

      <View style={{ marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
        <CustomInputText
          PlaceHolder="Bank name"
          onTextChange={setName}
        />
        {errors.nameError && <Text style={styles.errorText}>{errors.nameError}</Text>}
      </View>

      <View style={{ marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
        <CustomInputText
          PlaceHolder="IFSC code"
          onTextChange={setIfsc}
        />
        {errors.ifscError && <Text style={styles.errorText}>{errors.ifscError}</Text>}
      </View>

      <View style={{ marginVertical: '2%', borderRadius: 7 }}>
        <DropdownInput
          label="Bank Type"
          placeholder="Select Bank Type"
          items={Bank_type}
          selectedValue={type}
          setSelectedValue={setType}
        />
      </View>

      <View style={{ marginVertical: '2%', borderRadius: 7 }}>
        <DropdownInput
          label="Status"
          placeholder="Select Status"
          items={Status}
          selectedValue={status}
          setSelectedValue={setStatus}
        />
      </View>

      <CustomButton
        text="Add Bank"
        txtcolor="#FFFFFF"
        bgcolor="#0C447D"
        borderColor="#0C447D"
        role="iButton"
        onPress={handleAddBank}
        disabled={!name || !ifsc || !type || !status}
      />
    </View>
  );
};

export default AddBank;

const styles = StyleSheet.create({
  errorText: {
    color: '#CC0000',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 12,
  },
});
