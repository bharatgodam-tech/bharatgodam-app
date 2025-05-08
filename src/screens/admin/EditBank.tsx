import React, { useEffect, useState } from "react";
import { StyleSheet, View, Text, Alert } from "react-native";
import CustomInputText from "../../components/CustomInputText";
import CustomButton from "../../components/CustomButton";
import HeaderComponent from "../../components/Header";
import DropdownInput from "../../components/customDropdown";
import { getAllBanks, updateBankById } from "../../service/api";
import Toast from "react-native-toast-message";

interface Bank {
  _id: string;
  bankName: string;
  ifscCode: string;
  type: string;
  status: string;
}

const StatusOptions = ["Active", "Inactive"];
const BankTypeOptions = ["Commercial", "Cooperative", "Central", "Savings"];

const EditBank: React.FC = ({ navigation }) => {
  const [banks, setBanks] = useState<Bank[]>([]);
  const [selectedBankId, setSelectedBankId] = useState<string>("");
  const [bankName, setBankName] = useState<string>("");
  const [ifsc, setIfsc] = useState<string>("");
  const [type, setType] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [errors, setErrors] = useState({
    bankError: "",
    nameError: "",
    ifscError: "",
    typeError: "",
    statusError: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      const response = await getAllBanks();
      setBanks(response.data.data);
    };
    fetchData();
  }, []);

  const handleBankSelect = (label: string) => {
    const selected = banks.find(
      (b) => `${b.bankName} - ${b.ifscCode}` === label
    );
    if (selected) {
      setSelectedBankId(selected._id);
      setBankName(selected.bankName);
      setIfsc(selected.ifscCode);
      setType(selected.type);
      setStatus(selected.status);
    }
  };

  const validateInputs = () => {
    let isValid = true;
    const tempErrors = {
      bankError: "",
      nameError: "",
      ifscError: "",
      typeError: "",
      statusError: "",
    };

    if (!selectedBankId) {
      tempErrors.bankError = "Please select a bank";
      isValid = false;
    }
    if (!bankName.trim()) {
      tempErrors.nameError = "Bank name is required";
      isValid = false;
    }
    if (!/^[A-Za-z]{4}\d{7}$/.test(ifsc)) {
      tempErrors.ifscError =
        "Invalid IFSC format (4 letters followed by 7 digits)";
      isValid = false;
    }
    if (!type) {
      tempErrors.typeError = "Bank type is required";
      isValid = false;
    }
    if (!status) {
      tempErrors.statusError = "Status is required";
      isValid = false;
    }

    setErrors(tempErrors);
    return isValid;
  };

  const handleUpdateBank = async () => {
    if (!validateInputs()) return;

    try {
      const payload = {
        bankName,
        ifscCode: ifsc,
        status,
        type,
      };

      const res=await updateBankById(selectedBankId, payload);
      
Toast.show({
        type: 'success',
        text1: 'Bank details updated successfully',
      });      navigation.goBack();
    } catch (err:any) {
      Toast.show({
              type:'error',
              text1:'Oops! Something went wrong',
              text2: err.response.data.error
            })
      console.error("Update Error:", err);
    }
  };

  return (
    <View style={{ marginHorizontal: 16, flex: 1 }}>
      <HeaderComponent title="Edit Bank" />

      <View style={{ marginVertical: "2%", borderRadius: 7 }}>
        <DropdownInput
          label="Bank name"
          placeholder="Select Bank"
          items={banks.map((bank) => `${bank.bankName} - ${bank.ifscCode}`)}
          selectedValue={`${bankName} - ${ifsc}`}
          setSelectedValue={handleBankSelect}
        />
        {errors.bankError && (
          <Text style={styles.errorText}>{errors.bankError}</Text>
        )}
      </View>

      <View style={{ marginVertical: "2%", borderWidth: 1, borderRadius: 7 }}>
        <CustomInputText PlaceHolder="Bank name" value={bankName} onTextChange={setBankName} />
        {errors.nameError && <Text style={styles.errorText}>{errors.nameError}</Text>}
      </View>

      <View style={{ marginVertical: "2%", borderWidth: 1, borderRadius: 7 }}>
        <CustomInputText PlaceHolder="IFSC code" value={ifsc} onTextChange={setIfsc} />
        {errors.ifscError && <Text style={styles.errorText}>{errors.ifscError}</Text>}
      </View>

      <View style={{ marginVertical: "2%", borderRadius: 7 }}>
        <DropdownInput
          label="Bank Type"
          placeholder="Select Bank Type"
          items={BankTypeOptions}
          selectedValue={type}
          setSelectedValue={setType}
        />
        {errors.typeError && <Text style={styles.errorText}>{errors.typeError}</Text>}
      </View>

      <View style={{ marginVertical: "2%", borderRadius: 7 }}>
        <DropdownInput
          label="Status"
          placeholder="Select Status"
          items={StatusOptions}
          selectedValue={status}
          setSelectedValue={setStatus}
        />
        {errors.statusError && <Text style={styles.errorText}>{errors.statusError}</Text>}
      </View>

      <CustomButton
        text="Update Bank"
        txtcolor="#FFFFFF"
        bgcolor="#0C447D"
        borderColor="#0C447D"
        role="iButton"
        onPress={handleUpdateBank}
        disabled={!bankName || !ifsc || !type || !status}
      />
    </View>
  );
};

export default EditBank;

const styles = StyleSheet.create({
  errorText: {
    color: "#CC0000",
    fontFamily: "NotoSerif-Regular",
    fontSize: 12,
  },
});
