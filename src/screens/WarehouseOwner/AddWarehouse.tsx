import {
    Dimensions,
    FlatList, Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import HeaderComponent from '../../components/Header';
import CustomButton from '../../components/CustomButton';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import CustomInputText from '../../components/CustomInputText';
import EmailInput from '../../components/EmailInput';
import PhoneInput from '../../components/PhoneInput';
import Dropdown from '../../components/Dropdown';
import statesOfIndia from '../../components/State';
import textStyles from '../../components/textStyles';
import ButtonWithAutoWidth from '../../components/ButtonWithAutoWidth';
import ArrowUpload from '../../assets/ArrowUpload';
import CheckBox from '../../components/CheckBox';
import PasswordInput from '../../components/PasswordInput';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Dissmiss from '../../assets/Dissmiss'
import DocumentPicker from 'react-native-document-picker';
import { warehouseApi } from '../../service/api';

const { width, height } = Dimensions.get('window');

interface Document {
    fileCopyUri: string | null;
    name: string;
    size: number;
    type: string;
    uri: string;
}

const AddWarehouse = ({ route }) => {
    const data = route.params ? route.params.data : [];
    console.log(data, 44);

    const [isClickedUnit, setIsClickedUnit] = useState<boolean | undefined>(
        false,
    );
    const [SelectedUnit, setSelectedUnit] = useState<string>('');
    const [token, setToken] = useState([]);
    const [isClicked, setIsClicked] = useState<boolean | undefined>(false);
    const [selectedItem, setSelectedItem] = useState<any>(null);
    const [menu, setMenu] = useState<number>(0);
    const [doc3, setDoc3] = useState<Document | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();
    const mappingFunction = (item: { name: any; id: any }) => `${item.name}`;
    const [inputs, setInputs] = useState<{ [key: string]: string }>({
        Warehouse_name: '',
        Warehouse_ID: '',
        Locality_area_street: '',
        Pin_code: '',
        City: '',
        Mobile_number: '',
        Total_capacity: '',
        Filled_capacity: '',
    });
    const [inputs1, setInputs1] = useState<{ [key: string]: string }>({
        Manager_name: '',
        Manager_email_id: '',
        Create_password: '',
    });

    const Unit = [{ unit: 'MT' }, { unit: 'QT' }];

    useEffect(() => {
        const gettoken = async () => {
            try {
                const storedData = await AsyncStorage.getItem('responseData');
                const responseData = JSON.parse(storedData)
                console.log(responseData, 96);
                setToken(responseData)
            } catch (error) {
                console.error(error.response.data);
            }
        }
        gettoken()
    }, [])

    const selectDoc = async (setDoc: React.Dispatch<React.SetStateAction<Document | null>>) => {
        try {
            const doc = await DocumentPicker.pickSingle({
                type: [DocumentPicker.types.pdf] // You can add more types if needed
            });
            const maxSizeInBytes = 10 * 1024 * 1024; // 10 MB in bytes
            if (doc.size > maxSizeInBytes) {
                setErrorMessage('Document size exceeds the limit (10 MB)');
                return;
            } else {
                setDoc(doc as Document);
                setErrorMessage(null);
                console.log(doc);
            }
        } catch (err) {
            if (DocumentPicker.isCancel(err)) {
                console.log("User cancelled the upload", err);
            } else {
                console.log(err);
            }
        }
    };

    const handleTextChange = (key: string) => (text: string) => {
        setInputs(prevInputs => ({
            ...prevInputs,
            [key]: text,
        }));
    };
    const handleTextChange1 = (key: string) => (text: string) => {
        setInputs1(prevInputs => ({
            ...prevInputs,
            [key]: text,
        }));
    };
    const handleAddWarehouse = async () => {
        // try {
        //     const response = await warehouseApi.addWarehouse(inputs.Warehouse_name, inputs.Locality_area_street, inputs.Locality_area_street, inputs.Locality_area_street, inputs.Locality_area_street, inputs.Locality_area_street, inputs.Locality_area_street, parseInt(inputs.Total_capacity), parseInt(inputs.Total_capacity), inputs.Locality_area_street, token.data._id, token.token);
        //     console.log(response, 99);
        //     if (response.data) {
        //         console.log(response.data.data, 101);
        //     }
        // } catch (error) {
        //     console.error(error.response.data);
        // }
        setMenu(1)
    }
    const handleNavigation = () => {
        const temp = data;
        temp.push(inputs);
        navigation.navigate('Warehouse', { data: data });
    };
    useEffect(() => {
        console.log('Items list updated:', inputs);
    }, [inputs]);
    useEffect(() => {
        console.log('Items list updated:', inputs1);
    }, [inputs1]);

    const allFieldsFilled = Object.values(inputs).every(input => input !== '') && (selectedItem !== null) && (SelectedUnit !== '');
    const allFieldsFilled1 = Object.values(inputs1).every(input => input !== '');
    const allFieldsFilled2 = (doc3 !== null);

    return (
        <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
            <HeaderComponent title={'Add warehouse'} />
            <View style={{ marginHorizontal: 16, flex: 1 }}>
                {menu == 0 ? (
                    <>
                        <View
                            style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <View
                                style={{
                                    width: 100,
                                    height: 6,
                                    borderRadius: 4,
                                    backgroundColor: '#0038FF',
                                }}></View>
                            <View
                                style={{
                                    width: 100,
                                    height: 6,
                                    borderRadius: 4,
                                    backgroundColor: '#CEDAE5',
                                }}></View>
                            <View
                                style={{
                                    width: 100,
                                    height: 6,
                                    borderRadius: 4,
                                    backgroundColor: '#CEDAE5',
                                }}></View>
                        </View>
                        <Text
                            style={[
                                textStyles.headingH6_5,
                                { color: '#1c1c1c', marginTop: 24, marginBottom: 6 },
                            ]}>
                            Warehouse details
                        </Text>
                        <ScrollView scrollEnabled={!isClicked}>
                            <View>
                                <View
                                    style={{
                                        marginVertical: '2%',
                                        borderWidth: 1,
                                        borderRadius: 7,
                                    }}>
                                    <CustomInputText
                                        PlaceHolder="Warehouse name"
                                        onTextChange={handleTextChange('Warehouse_name')}
                                    />
                                </View>
                                <View
                                    style={{
                                        marginVertical: '2%',
                                        borderWidth: 1,
                                        borderRadius: 7,
                                    }}>
                                    <CustomInputText
                                        PlaceHolder="Warehouse ID"
                                        onTextChange={handleTextChange('Warehouse_ID')}
                                    />
                                </View>
                                <View
                                    style={{
                                        marginVertical: '2%',
                                        borderWidth: 1,
                                        borderRadius: 7,
                                    }}>
                                    <CustomInputText
                                        PlaceHolder="Locality / Area / Street "
                                        onTextChange={handleTextChange('Locality_area_street')}
                                    />
                                </View>
                                <View
                                    style={{
                                        marginVertical: '2%',
                                        borderWidth: 1,
                                        borderRadius: 7,
                                    }}>
                                    <CustomInputText PlaceHolder="Landmark (optional)" />
                                </View>
                                <View
                                    style={{
                                        marginVertical: '2%',
                                        borderWidth: 1,
                                        borderRadius: 7,
                                        zIndex: -1,
                                    }}>
                                    <CustomInputText
                                        PlaceHolder="Pin code"
                                        onTextChange={handleTextChange('Pin_code')}
                                        keyboard='numeric'
                                    />
                                </View>
                                <View
                                    style={{
                                        marginVertical: '2%',
                                        borderWidth: 1,
                                        borderRadius: 7,
                                    }}>
                                    <CustomInputText
                                        PlaceHolder="City"
                                        onTextChange={handleTextChange('City')}
                                    />
                                </View>
                                {isClicked ? (
                                    <View>
                                        <ScrollView
                                            showsVerticalScrollIndicator={false}
                                            style={styles.ScrollView}>
                                            {statesOfIndia.map((item, index) => (
                                                <TouchableOpacity
                                                    key={index}
                                                    style={{
                                                        width: '100%',
                                                        borderRadius: 8,
                                                        height: 50,
                                                        justifyContent: 'center',
                                                    }}
                                                    onPress={() => {
                                                        setSelectedItem(item);
                                                        setIsClicked(false);
                                                    }}>
                                                    <Text style={{ fontWeight: 'bold', paddingLeft: 20 }}>
                                                        {mappingFunction(item)}
                                                    </Text>
                                                </TouchableOpacity>
                                            ))}
                                        </ScrollView>
                                    </View>
                                ) : null}
                                <TouchableOpacity
                                    style={{
                                        width: '100%',
                                        marginVertical: '2%',
                                        height: 55,
                                        justifyContent: 'center',
                                        borderWidth: 1,
                                        borderRadius: 7,
                                    }}
                                    onPress={() => {
                                        setIsClicked(!isClicked);
                                    }}>
                                    <View
                                        style={{
                                            height: '100%',
                                            justifyContent: 'space-evenly',
                                            paddingHorizontal: 12,
                                            position: 'absolute',
                                        }}>
                                        {selectedItem == null ? null : (
                                            <Text style={textStyles.bodyB4}>State</Text>
                                        )}
                                        <Text
                                            style={
                                                selectedItem == null
                                                    ? textStyles.bodyB3
                                                    : [textStyles.headingH8, { color: 'black' }]
                                            }>
                                            {selectedItem == null
                                                ? 'State'
                                                : mappingFunction(selectedItem)}
                                        </Text>
                                    </View>
                                </TouchableOpacity>
                                <View
                                    style={{
                                        marginVertical: '2%',
                                        borderWidth: 1,
                                        borderRadius: 7,
                                    }}>
                                    <CustomInputText
                                        PlaceHolder="Mobile number"
                                        onTextChange={handleTextChange('Mobile_number')}
                                        keyboard='phone-pad'
                                    />
                                </View>
                                {/* <View style={{ marginVertical: '2%', }}>
                                    <PhoneInput />
                                </View> */}
                                <View
                                    style={{
                                        marginVertical: '2%',
                                        flexDirection: 'row',
                                        justifyContent: 'space-between',
                                    }}>
                                    <View style={{ width: 200, borderWidth: 1, borderRadius: 7 }}>
                                        <CustomInputText
                                            PlaceHolder="Total capacity"
                                            onTextChange={handleTextChange('Total_capacity')}
                                            keyboard='numeric'
                                        />
                                    </View>
                                    <TouchableOpacity
                                        style={{
                                            width: '35%',
                                            borderWidth: 1,
                                            borderRadius: 8,
                                            paddingLeft: 12,
                                            justifyContent: 'center',
                                        }}
                                        onPress={() => setIsClickedUnit(!isClickedUnit)}>
                                        {SelectedUnit == '' ? null : (
                                            <Text style={textStyles.bodyB4}>Unit</Text>
                                        )}
                                        <Text
                                            style={
                                                SelectedUnit == ''
                                                    ? textStyles.bodyB3
                                                    : [textStyles.headingH8, { color: 'black' }]
                                            }>
                                            {SelectedUnit == '' ? 'Unit' : SelectedUnit}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                                <View
                                    style={{
                                        marginVertical: '2%',
                                        flexDirection: 'row',
                                        justifyContent: 'space-between',
                                    }}>
                                    <View style={{ width: 200, borderWidth: 1, borderRadius: 7 }}>
                                        <CustomInputText
                                            PlaceHolder="Filled capacity"
                                            onTextChange={handleTextChange('Filled_capacity')}
                                            keyboard='numeric'
                                        />
                                    </View>
                                    <TouchableOpacity
                                        style={{
                                            width: '35%',
                                            borderWidth: 1,
                                            borderRadius: 8,
                                            paddingLeft: 12,
                                            justifyContent: 'center',
                                        }}
                                        onPress={() => setIsClickedUnit(!isClickedUnit)}>
                                        {SelectedUnit == '' ? null : (
                                            <Text style={textStyles.bodyB4}>Unit</Text>
                                        )}
                                        <Text
                                            style={
                                                SelectedUnit == ''
                                                    ? textStyles.bodyB3
                                                    : [textStyles.headingH8, { color: 'black' }]
                                            }>
                                            {SelectedUnit == '' ? 'Unit' : SelectedUnit}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                                {isClickedUnit ? (
                                    <ScrollView
                                        showsVerticalScrollIndicator={false}
                                        style={styles.UnitScrollView}>
                                        {Unit.map((item, index) => (
                                            <TouchableOpacity
                                                key={index}
                                                style={{
                                                    width: '100%',
                                                    borderRadius: 8,
                                                    height: 31,
                                                    marginVertical: 9,
                                                    justifyContent: 'center',
                                                }}
                                                onPress={() => {
                                                    setSelectedUnit(item.unit);
                                                    setIsClickedUnit(!isClickedUnit);
                                                }}>
                                                <Text style={{ fontWeight: 'bold', paddingLeft: 20 }}>
                                                    {item.unit}
                                                </Text>
                                            </TouchableOpacity>
                                        ))}
                                    </ScrollView>
                                ) : (
                                    <></>
                                )}
                            </View>

                            <CustomButton
                                text="Save and continue"
                                txtcolor="#FFFFFF"
                                bgcolor="#0C447D"
                                borderColor="#0C447D"
                                role="iButton"
                                onPress={() => handleAddWarehouse()}
                                disabled={!allFieldsFilled}
                            />
                        </ScrollView>
                    </>
                ) : (
                    <></>
                )}
                {menu == 1 ? (
                    <>
                        <View
                            style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <View
                                style={{
                                    width: 100,
                                    height: 6,
                                    borderRadius: 4,
                                    backgroundColor: '#CEDAE5',
                                }}></View>
                            <View
                                style={{
                                    width: 100,
                                    height: 6,
                                    borderRadius: 4,
                                    backgroundColor: '#0038FF',
                                }}></View>
                            <View
                                style={{
                                    width: 100,
                                    height: 6,
                                    borderRadius: 4,
                                    backgroundColor: '#CEDAE5',
                                }}></View>
                        </View>
                        <Text
                            style={[
                                textStyles.headingH6_5,
                                { color: '#1c1c1c', marginTop: 24, marginBottom: 16 },
                            ]}>
                            WDRA and warehouse facilities
                        </Text>
                        <View style={{ flexDirection: 'row', marginBottom: 17 }}>
                            <Text style={[textStyles.headingH7, { color: '#1c1c1c' }]}>
                                Are you WDRA registered?
                            </Text>
                        </View>
                        <View
                            style={{
                                alignItems: 'center',
                                height: 137,
                                gap: 8,
                                paddingHorizontal: 12,
                                paddingVertical: 16,
                                borderStyle: 'dashed',
                                borderWidth: 1,
                                borderColor: '#86A2BE',
                                borderRadius: 8,
                                backgroundColor: 'UI',
                            }}>
                            <Text
                                style={[
                                    textStyles.headingH7,
                                    {
                                        color: 'black',
                                    },
                                ]}>
                                WDRA certificate
                            </Text>
                            <Text
                                style={[
                                    textStyles.bodyB3,
                                    {
                                        color: '#707371',
                                    },
                                ]}>
                                File format : Pdf
                            </Text>
                            <View style={{ width: '42%' }}>
                                <ButtonWithAutoWidth
                                    text="  Upload"
                                    role="iButton"
                                    component={() => <ArrowUpload />}
                                    txtcolor="#FFFFFF"
                                    bgcolor="#0C447D"
                                    borderColor="#0C447D"
                                />
                            </View>
                        </View>
                        <View style={{ gap: 8, marginVertical: 16 }}>
                            <Text style={[textStyles.headingH7, { color: '#1c1c1c' }]}>
                                Facilities
                            </Text>
                            <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                                Add the facilities that your warehouse has
                            </Text>
                            <View style={{ gap: 10 }}>
                                <View
                                    style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                    <CheckBox />
                                    <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                                        24 x 7 security
                                    </Text>
                                </View>
                                <View
                                    style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                    <CheckBox />
                                    <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                                        Cold storage
                                    </Text>
                                </View>
                                <View
                                    style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                    <CheckBox />
                                    <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                                        Dry storage
                                    </Text>
                                </View>
                                <View
                                    style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                    <CheckBox />
                                    <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                                        Bank loan
                                    </Text>
                                </View>
                                <View
                                    style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                    <CheckBox />
                                    <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                                        license
                                    </Text>
                                </View>
                                <View
                                    style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                    <CheckBox />
                                    <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                                        Logistics
                                    </Text>
                                </View>
                                <View
                                    style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                    <CheckBox />
                                    <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                                        Climate control
                                    </Text>
                                </View>
                                <View
                                    style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                    <CheckBox />
                                    <Text style={[textStyles.bodyB3, { color: '#1c1c1c' }]}>
                                        Fire safety
                                    </Text>
                                </View>
                            </View>
                        </View>
                        <CustomButton
                            text="Save and continue"
                            txtcolor="#FFFFFF"
                            bgcolor="#0C447D"
                            borderColor="#0C447D"
                            role="iButton"
                            onPress={() => setMenu(2)}
                        />
                    </>
                ) : (
                    <></>
                )}
                {menu == 2 ? (
                    <>
                        <View
                            style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <View
                                style={{
                                    width: 100,
                                    height: 6,
                                    borderRadius: 4,
                                    backgroundColor: '#CEDAE5',
                                }}></View>
                            <View
                                style={{
                                    width: 100,
                                    height: 6,
                                    borderRadius: 4,
                                    backgroundColor: '#CEDAE5',
                                }}></View>
                            <View
                                style={{
                                    width: 100,
                                    height: 6,
                                    borderRadius: 4,
                                    backgroundColor: '#0038FF',
                                }}></View>
                        </View>
                        <Text
                            style={[
                                textStyles.headingH6_5,
                                { color: '#1c1c1c', marginTop: 24, marginBottom: 14 },
                            ]}>
                            Manager details
                        </Text>
                        <View
                            style={{ marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
                            <CustomInputText
                                PlaceHolder="Manager name"
                                onTextChange={handleTextChange1('Manager_name')}
                            />
                        </View>
                        <View
                            style={{ marginVertical: '2%', borderWidth: 1, borderRadius: 7 }}>
                            <CustomInputText
                                PlaceHolder="Manager email id"
                                onTextChange={handleTextChange1('Manager_email_id')}
                            />
                        </View>
                        <View style={{ marginVertical: '2%', borderRadius: 7 }}>
                            <PasswordInput
                                onTextChange={handleTextChange1('Create_password')}
                                PlaceHolder="Create password"
                            />
                        </View>
                        <Text
                            style={[textStyles.bodyB4, { color: '#707371', marginBottom: 16 }]}>
                            Use 6 or more characters
                        </Text>
                        <CustomButton
                            text="Register"
                            txtcolor="#FFFFFF"
                            bgcolor="#0C447D"
                            borderColor="#0C447D"
                            role="iButton"
                            onPress={() => {
                                setMenu(0);
                                handleNavigation();
                            }}
                            disabled={!allFieldsFilled1}
                        />
                    </>
                ) : (
                    <></>
                )}
            </View>
        </View>
    );
};

export default AddWarehouse;

const styles = StyleSheet.create({
    ScrollView: {
        backgroundColor: 'white',
        width: '100%',
        zIndex: 2,
        position: 'absolute',
        top: -300,
        // left: '5%',
        height: 300,
        borderWidth: 0.5,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 5, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    UnitScrollView: {
        backgroundColor: 'white',
        width: '35%',
        zIndex: 1,
        position: 'absolute',
        top: '65%',
        left: '65%',
        height: 'auto',
        borderWidth: 0.5,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 5, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
});
