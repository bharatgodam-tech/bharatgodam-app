import { SafeAreaView, StyleSheet, View, Text } from "react-native"
import { useState } from "react";
import CustomInputText from "../../components/CustomInputText";
import CustomButton from "../../components/CustomButton";
import HeaderComponent from "../../components/Header";
import DropdownInput from "../../components/customDropdown";
import { addBankbyAdmin } from "../../service/api";
import { useTranslation } from "react-i18next";

const Status = ['Active', 'Inactive'];
const Bank_type = ['Commercial', 'Cooperative', 'Central'];

const AddBank: React.FC<AddBankScreenProps> = ({ navigation }) => {
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [name, setName] = useState("");
  const [ifsc, setIfsc] = useState("");
  const [errors, setErrors] = useState({
    nameError: "",
    ifscError: "",
    typeError: "",
    statusError: "",
  });

  const { t, i18n } = useTranslation();
  // Validate inputs
  const validateInputs = () => {
    let isValid = true;
    let tempErrors = {
      nameError: "",
      ifscError: "",
      typeError: "",
      statusError: "",
    };

    // Validate Bank Name
    if (name.trim() === '') {
      tempErrors.nameError = t('Bank name is required');
      isValid = false;
    } else if (name.length < 3) {
      tempErrors.nameError = t("Bank name should be at least 3 characters");
      isValid = false;
    } else if (/[^A-Za-z0-9\s\-]/.test(name)) {
      tempErrors.nameError = t("Bank name should only contain letters, numbers, and hyphens");
      isValid = false;
    } else if (name.length < 3) {
      tempErrors.nameError = t("Bank name should be at least 3 characters");
      isValid = false;
    } else if (/[^A-Za-z0-9\s\-]/.test(name)) {
      tempErrors.nameError = t("Bank name should only contain letters, numbers, and hyphens");
      isValid = false;
    }

    // Validate IFSC Code
    if (ifsc.trim() === '') {
      tempErrors.ifscError = t('IFSC code is required');
      isValid = false;
    } else if (!/^[A-Za-z]{4}\d{7}$/.test(ifsc)) {
      tempErrors.ifscError = t("Invalid IFSC format (4 letters followed by 7 digits)");
      isValid = false;
    }

    // Validate Bank Type
    if (type.trim() === "") {
      tempErrors.typeError = t("Bank type is required");
      isValid = false;
    }

    // Validate Status
    if (status.trim() === "") {
      tempErrors.statusError = t("Status is required");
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
      console.log(name, status, type, ifsc)
      const response = await addBankbyAdmin(name, status, type, ifsc);
      // if (response.data) {
      //   console.log("Bank data : ", response.data);
      navigation.goBack();
      // }
    } catch (error: any) {
      console.error('Add Bank error:', error.response.data.error);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }}>
      <HeaderComponent title={t('Add Bank')} />
        <View style={{  marginHorizontal: 16,}}>

      <View style={{ marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
        <CustomInputText PlaceHolder={t("Bank name")} onTextChange={setName} />
        {errors.nameError && (
          <Text style={styles.errorText}>{errors.nameError}</Text>
        )}
      </View>

      <View style={{ marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
        <CustomInputText PlaceHolder={t("IFSC code")} onTextChange={setIfsc} />
        {errors.ifscError && (
          <Text style={styles.errorText}>{errors.ifscError}</Text>
        )}
      </View>

      <View style={{ marginVertical: '2%', borderRadius: 7, zIndex: 9 }}>
        <View style={{ zIndex: 40 }}>
          <DropdownInput
            label={t("Select Bank Type")}
            placeholder={t("Select Bank Type")}
            items={Bank_type}
            selectedValue={type}
            setSelectedValue={setType}
          />
        </View>
        {errors.typeError && <Text style={styles.errorText}>{errors.typeError}</Text>}
      </View>

      <View style={{ marginVertical: '2%', borderRadius: 7, zIndex: 8 }}>
        <View style={{ zIndex: 20 }}>
          <DropdownInput
            label={t("Select Status")}
            placeholder={t("Select Status")}
            items={Status}
            selectedValue={status}
            setSelectedValue={setStatus}
          />
        </View>
        {errors.statusError && <Text style={styles.errorText}>{errors.statusError}</Text>}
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
    </SafeAreaView>
  )
}

export default AddBank;

const styles = StyleSheet.create({
  errorText: {
    color: '#CC0000',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 12,
  },
});
