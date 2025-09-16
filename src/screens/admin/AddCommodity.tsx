import {useNavigation} from '@react-navigation/native';
import React, {useState} from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Toast from 'react-native-toast-message';
import Plus from '../../assets/Plus';
import ButtonWithAutoWidth from '../../components/ButtonWithAutoWidth';
import CustomCheckBox from '../../components/customCheckBox';
import CustomInputText from '../../components/CustomInputText';
import HeaderComponent from '../../components/Header';
import textStyles from '../../components/textStyles';
import {AddCommodityAdmin} from '../../service/api';
import { useTranslation } from 'react-i18next';

const AddCommodity = ({ route }) => {
  const { getData } = route.params;
  const {t} = useTranslation(); 
  const [commodities, setCommodities] = useState([
    {name: '', selectedWeights: [] as string[], newWeights: [] as string[]},
  ]);
  const navigation = useNavigation();

  const weights = ['25kg', '50kg', '75kg', '100kg'];

  const handleWeightSelection = (index: number, weight: string) => {
    setCommodities(prev =>
      prev.map((commodity, i) =>
        i === index
          ? {
              ...commodity,
              selectedWeights: commodity.selectedWeights.includes(weight)
                ? commodity.selectedWeights.filter(w => w !== weight)
                : [...commodity.selectedWeights, weight],
            }
          : commodity,
      ),
    );
  };

  const handleNameChange = (index: number, text: string) => {
    setCommodities(prev =>
      prev.map((commodity, i) =>
        i === index ? {...commodity, name: text} : commodity,
      ),
    );
  };

  const handleAddCommodity = () => {
    setCommodities(prev => [
      ...prev,
      {name: '', selectedWeights: [], newWeights: []},
    ]);
  };

  const handleAddNewWeight = (index: number) => {
    setCommodities(prev =>
      prev.map((commodity, i) =>
        i === index
          ? {...commodity, newWeights: [...commodity.newWeights, '']}
          : commodity,
      ),
    );
  };

  const handleNewWeightChange = (
    index: number,
    weightIndex: number,
    text: string,
  ) => {
    setCommodities(prev =>
      prev.map((commodity, i) =>
        i === index
          ? {
              ...commodity,
              newWeights: commodity.newWeights.map((w, wi) =>
                wi === weightIndex ? text : w,
              ),
            }
          : commodity,
      ),
    );
  };

  const handleSave = async () => {
    for (const {name, selectedWeights, newWeights} of commodities) {
      if (!name) {
        Alert.alert(
          t('Error'),
          t('Please enter a commodity name for all commodities.'),
        );
        return;
      }
      if (selectedWeights.length === 0 && newWeights.every(w => w === '')) {
        Alert.alert(
          t('Error'),
          t('Please select or add at least one bag size for all commodities.'),
        );
        return;
      }
    }

    try {
      for (const {name, selectedWeights, newWeights} of commodities) {
        const allWeights = [...selectedWeights, ...newWeights.filter(w => w)];
        await AddCommodityAdmin(name, allWeights);
      }

      Toast.show({
        type: 'success',
        text1: t('Commodities added successfully'),
      });
      navigation.goBack();
      getData();
      // navigation.navigate('Commodities');
    } catch (error) {
      Alert.alert('Error', error as string);
    }
  };

  return (
    <SafeAreaView style={{flex: 1, gap: 4, backgroundColor: 'white'}}>
      <HeaderComponent title={t("Add new Commodity")} />
      <ScrollView style={{width: '100%'}}>
        {commodities.map((commodity, index) => (
          <View key={index} style={{marginVertical: 10, alignItems: 'center'}}>
            <View
              style={{
                marginVertical: '5%',
                borderWidth: 1,
                borderRadius: 7,
                width: '90%',
              }}>
              <CustomInputText
                PlaceHolder={`${t('Commodity')} ${index + 1}`}
                onTextChange={text => handleNameChange(index, text)}
                value={commodity.name}
              />
            </View>
            <View style={{width: '95%', marginLeft: '5%'}}>
              <Text
                style={[
                  textStyles.headingH7,
                  {textAlign: 'center', color: 'black'},
                ]}>
                {t('Available Options')}
              </Text>
              {weights.map(weight => (
                <TouchableOpacity
                  key={weight}
                  onPress={() => handleWeightSelection(index, weight)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    borderBottomWidth: 1,
                    borderColor: '#E0E1E1',
                    height: 62,
                  }}>
                  <View pointerEvents="none">
                    <CustomCheckBox
                      value={commodity.selectedWeights.includes(weight)}
                    />
                  </View>
                  <Text style={{marginLeft: 10, color: 'black' }}>{weight}</Text>
                </TouchableOpacity>
              ))}
              {commodity.newWeights.map((newWeight, weightIndex) => (
                <View
                  key={weightIndex}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginVertical: 5,
                  }}>
                  <CustomInputText
                    PlaceHolder="Enter new bag size"
                    value={newWeight}
                    onTextChange={text =>
                      handleNewWeightChange(index, weightIndex, text)
                    }
                  />
                </View>
              ))}
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 8,
                  justifyContent: 'center',
                  marginTop: 16,
                }}>
                <TouchableOpacity
                  onPress={() => handleAddNewWeight(index)}
                  style={{
                    // backgroundColor: '#0C447D',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: 24,
                    // marginBottom: 10,
                  }}>
                  <Plus props={undefined} color={'#0C447D'} />
                </TouchableOpacity>
                <Text style={[textStyles.buttonTextUnderline]}>
                  {t('Add new bag Size')}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 8,
          justifyContent: 'center',
        }}>
        <TouchableOpacity
          onPress={handleAddCommodity}
          style={{
            width: 40,
            height: 40,
            backgroundColor: '#0C447D',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 24,
            marginBottom: 10,
          }}>
          <Plus props={undefined} color={'#fff'} />
        </TouchableOpacity>
        <Text style={[textStyles.headingH6_5, {color: 'black'}]}>
          {t('Add another commodity')}
        </Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '92%',
          marginBottom: '10%',
          marginTop: '2%',
          marginLeft: '4%',
          gap: 8,
        }}>
        <View style={{width: '46%'}}>
          <ButtonWithAutoWidth
            role="iButton"
            text="Cancel"
            borderColor="#07294B"
            txtcolor="#07294B"
            onPress={() => navigation.goBack()}
          />
        </View>
        <View style={{width: '46%'}}>
          <ButtonWithAutoWidth
            role="iButton"
            text="Save"
            bgcolor="#0C447D"
            borderColor="#0C447D"
            txtcolor="#FFFFFF"
            onPress={handleSave}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default AddCommodity;
