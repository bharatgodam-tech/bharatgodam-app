import { SafeAreaView, StyleSheet, View } from "react-native"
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
import Toast from "react-native-toast-message";
import ButtonWithAutoWidth from "../../components/ButtonWithAutoWidth";
import { useTranslation } from "react-i18next";


type EditmanagerScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Add Manager'
>;

interface Errors {
  nameError: string;
  emailError: string;
}

const EditManager: React.FC<EditmanagerScreenProps> = ({ navigation }) => {


  const [inputs1, setInputs1] = useState<{ [key: string]: string }>({
    managerName: "",
    email: "",
    password: ""
  })
 const { t } = useTranslation();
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
        Toast.show({
          text1: 'Manager added successfully!',
        })
        console.log("Manager data : ", response.data);
        navigation.navigate('Warehouse');
      }
    } catch (error: any) {
      Toast.show({
        text1: error?.response?.data?.error || "Some error occurred",
        type: 'error',
      })
      console.error(error?.response?.data);
    }
  };

  // const handleNavigation = () => {
  //   navigation.navigate('Warehouse');
  // };

  return (
    <View style={{ marginHorizontal: 16, flex: 1 }}>
      <HeaderComponent title={`${t('Add Manager')}`} />
      <Text
        style={[
          textStyles.headingH6_5,
          { color: '#1c1c1c', marginTop: 24, marginBottom: 14 },
        ]}>
        {t('managerDetails')}
      </Text>
      <View
        style={{ marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
        <CustomInputText
          PlaceHolder= {t('managerName')}
          onTextChange={handleTextChange1('managerName')}
        />
      </View>
      {errors.nameError && (
        <Text style={styles.errorText}>{errors.nameError}</Text>
      )}
      <View
        style={{ marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
        <CustomInputText
          PlaceHolder= {t('managerMail')}
          onTextChange={handleTextChange1('email')}
        />
      </View>
      {errors.emailError && (
        <Text style={styles.errorText}>{errors.emailError}</Text>
      )}
      <View style={{ marginVertical: '2%', borderRadius: 7 }}>
        <PasswordInput
          onTextChange={handleTextChange1('password')}
          PlaceHolder= {t('createPass')}
        />
      </View>
      <Text
        style={[textStyles.bodyB4, { color: '#707371', marginBottom: 16 }]}>
        {t("passRule")}
      </Text>
      
        <ButtonWithAutoWidth
          text={t("register")}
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
  )
}

export default EditManager

const styles = StyleSheet.create({
  errorText: {
    color: '#CC0000',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 12,
  },
});

