import {NavigationProp, useNavigation} from '@react-navigation/native';
import React, {useState} from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {RadioButton} from 'react-native-paper';
import {useDispatch} from 'react-redux';
import CustomButton from '../../components/CustomButton';
import CustomInputText from '../../components/CustomInputText';
import HeaderComponent from '../../components/Header';
import CustomModal from '../../components/LoadingModal';
import PasswordInput from '../../components/PasswordInput';
import textStyles from '../../components/textStyles';
import {
  setName,
  setRole,
  setToken,
  updateLoggedIn,
} from '../../redux/slices/user';
import {authApi} from '../../service/api';
import {storeName, storeRole, storeToken} from '../../utils/auth';

const FinishWithEmail = ({route}) => {
  const {email} = route?.params;
  const {token} = route?.params;
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();
  const [isVisible, setisVisible] = useState<boolean>(false);
  const [checked, setChecked] = useState('');
  const [fname, setFname] = useState('');
  const [lname, setLname] = useState('');
  const [pass, setPass] = useState('');
  const dispatch = useDispatch();

  const allFieldsFilled =
    pass !== '' && lname !== '' && fname !== '' && checked !== '';

  const handleCreateAccount = async () => {
    try {
      setisVisible(true);
      if (checked == 'Farmer/FPO/Trader') {
        const response = await authApi.SIGNUP_WITH_FARMER_WITH_EMAIL(
          fname,
          lname,
          pass,
          token,
        );
        console.log(response.data.token);
        navigation.navigate('SelectRole', {
          token: response.data.token,
          nav: 'email',
        });
      } else {
        const response = await authApi.CREATE_ACCOUNT_WITH_EMAIL(
          fname,
          lname,
          checked,
          pass,
          token,
        );
        if (response.data) {
          const token = response.data.token;
          const name = response.data.data.firstName;
          const role = 'owner';
          await storeRole(role);
          await storeToken(token);
          await storeName(name);
          dispatch(updateLoggedIn(true));
          dispatch(setRole(role));
          dispatch(setToken(token));
          dispatch(setName(name));

          checked == 'Warehouse owner'
            ? navigation.navigate('Dashboard', {variant: 'owner'})
            : null;
        }
      }
    } catch (error) {
      console.error('Verification failed:', error);
    } finally {
      setisVisible(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled">
            <HeaderComponent title="Finish creating account" />
            <View style={styles.inputContainer}>
              <CustomInputText
                PlaceHolder="First Name"
                onTextChange={text => setFname(text)}
              />
              <View style={styles.inputSeparator}></View>
              <CustomInputText
                PlaceHolder="Last Name"
                onTextChange={text => setLname(text)}
              />
            </View>
            <View style={styles.inputContainer}>
              <Text style={[textStyles.bodyB4, styles.text]}>Email</Text>
              <Text
                style={[textStyles.headingH8, {color: '#222222', marginLeft: 10}]}>
                {email}
              </Text>
            </View>
            <View style={styles.EmailContainer}>
              <PasswordInput onTextChange={text => setPass(text)} />
            </View>
            <View style={styles.professionTextContainer}>
              <Text style={styles.professionText}>Select a profession</Text>
            </View>
            <View style={styles.radioButtonsContainer}>
              <View style={styles.radioButton}>
                <RadioButton.Android
                  value="Farmer/FPO/Trader"
                  status={checked === 'Farmer/FPO/Trader' ? 'checked' : 'unchecked'}
                  onPress={() => setChecked('Farmer/FPO/Trader')}
                />
                <Text style={styles.radioButtonText}>Farmer/FPO/Trader</Text>
              </View>
              <View style={styles.radioButton}>
                <RadioButton.Android
                  value="Warehouse owner"
                  status={checked === 'Warehouse owner' ? 'checked' : 'unchecked'}
                  onPress={() => setChecked('Warehouse owner')}
                />
                <Text style={styles.radioButtonText}>Warehouse owner</Text>
              </View>
              {/* <View style={styles.radioButton}>
                          <RadioButton
                              value='Pledge'
                              status={checked === 'Pledge' ? 'checked' : 'unchecked'}
                              onPress={() => setChecked('Pledge')}
                          />
                          <Text style={styles.radioButtonText}>Pledge</Text>
                      </View> */}
              <View style={styles.buttonContainer}>
                <CustomButton
                  role="iButton"
                  text="Register"
                  txtcolor="#FFFFFF"
                  bgcolor="#0C447D"
                  borderColor="#0C447D"
                  onPress={() => handleCreateAccount()}
                  disabled={!allFieldsFilled}
                />
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
        <CustomModal isVisible={isVisible} setIsVisible={setisVisible} />
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
  },
  inputContainer: {
    margin: '3%',
    borderWidth: 1,
    borderRadius: 7,
  },
  EmailContainer: {
    height: 55,
    paddingHorizontal: 10,
  },
  inputSeparator: {
    borderTopWidth: 1,
    width: '100%',
  },
  text: {
    paddingLeft: 12,
    padding: '2%',
  },
  professionTextContainer: {
    padding: '4%',
  },
  professionText: {
    fontWeight: 'bold',
    color: '#1C1C1C',
    fontSize: 15,
  },
  radioButtonsContainer: {
    padding: '1%',
  },
  radioButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1C1C1C',
  },
  buttonContainer: {
    padding: 10,
    paddingTop: 15,
  },
});

export default FinishWithEmail;
