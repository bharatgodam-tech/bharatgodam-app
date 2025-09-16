import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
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
import { editCommodityAdmin } from '../../service/api';
import { useTranslation } from 'react-i18next';

export default function AddCommodity({ route }) {
    const { item } = route.params;
  const { getData } = route.params;
    const { t } = useTranslation();
    const navigation = useNavigation();
    const [commodityName, setCommodityName] = useState(item.name);
    const [selectedWeights, setSelectedWeights] = useState(item.bags);
    const [newWeights, setNewWeights] = useState([]);

    const handleNameChange = (text) => {
        setCommodityName(text);
    };

    const handleWeightSelection = (weight) => {
        setSelectedWeights(prev => {
            if (prev.includes(weight)) {
                return prev.filter(w => w !== weight);
            }
            return [...prev, weight];
        });
    };

    const handleAddNewWeight = () => {
        setNewWeights(prev => [...prev, '']);
    };

    const handleNewWeightChange = (text, index) => {
        setNewWeights(prev => {
            const updated = [...prev];
            updated[index] = text;
            return updated;
        });
    };

    const handleChange = async () => {
        if (!commodityName) {
            Alert.alert(
                t('Error'),
                t('Please enter a commodity name.'),
            );
            return;
        }
        const allWeights = [
            ...selectedWeights,
            ...newWeights.filter(w => w),
        ];
        if (allWeights.length === 0) {
            Alert.alert(
                t('Error'),
                t('Please select or add at least one bag size.'),
            );
            return;
        }
        console.log('Updated total bags:', allWeights);
        try {
            await editCommodityAdmin(item._id, commodityName, allWeights);
            Toast.show({
                type: 'success',
                text1: t('Commodity updated successfully'),
            });
            navigation.goBack();
            getData();
        } catch (error) {
            Alert.alert('Error', error);
        }
    };

    return (
        <SafeAreaView style={{ flex: 1, gap: 4, backgroundColor: 'white' }}>
            {console.log(JSON.stringify(item._id))}
            <HeaderComponent title={t('Edit Commodity')} />
            <ScrollView style={{ width: '100%' }}>
                <View style={{ marginVertical: 10, alignItems: 'center' }}>
                    <View
                        style={{
                            marginVertical: '5%',
                            borderWidth: 1,
                            borderRadius: 7,
                            width: '90%',
                        }}>
                        <CustomInputText
                            PlaceHolder={t(item.name)}
                            onTextChange={text => handleNameChange(text)}
                            value={commodityName}
                        />
                    </View>
                    <View style={{ width: '95%', marginLeft: '5%' }}>
                        {item.bags.map((weight) => (
                            <View
                                key={weight}
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    borderBottomWidth: 1,
                                    borderColor: '#E0E1E1',
                                    height: 62,
                                }}>
                                <CustomCheckBox
                                    value={selectedWeights.includes(weight)}
                                    onPress={() => handleWeightSelection(weight)}
                                />
                                <Text style={{ marginLeft: 10, color: 'black' }}>{weight}</Text>
                            </View>
                        ))}
                        {newWeights.map((weight, index) => (
                            <View
                                key={`new-${index}`}
                                style={{
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    borderBottomWidth: 1,
                                    borderColor: '#E0E1E1',
                                    height: 62,
                                }}>
                                <CustomInputText
                                    PlaceHolder={t('Enter new bag size')}
                                    onTextChange={text => handleNewWeightChange(text, index)}
                                    value={weight}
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
                                onPress={handleAddNewWeight}
                                style={{
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    borderRadius: 24,
                                }}>
                                <Plus props={undefined} color={'#0C447D'} />
                            </TouchableOpacity>
                            <Text style={[textStyles.buttonTextUnderline]}>
                                {t('Add new bag Size')}
                            </Text>
                        </View>
                    </View>
                </View>
            </ScrollView>
            <View style={{ padding: 10 }}>
                <ButtonWithAutoWidth
                    role="iButton"
                    text={t("Change")}
                    bgcolor="#0C447D"
                    borderColor="#0C447D"
                    txtcolor="#FFFFFF"
                    onPress={handleChange}
                />
            </View>
        </SafeAreaView>
    );
}