import { Image, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import * as Imagepicker from 'react-native-image-picker'
import HomeHeader from '../../components/HomeHeader'
import HomeMenu from '../../components/HomeMenu'
import HomeNotification from '../../components/HomeNotification'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import textStyles from '../../components/textStyles'
import Location from '../../assets/Location'
import ButtonWithAutoWidth from '../../components/ButtonWithAutoWidth'
import ArrowUpload from '../../assets/ArrowUpload'
import Dissmiss from '../../assets/Dissmiss'
import Commodity from '../../assets/Commodity'
import CheckBox from '../../components/CheckBox'
import HeaderComponent from '../../components/Header'
import Plus from '../../assets/Plus'
import { warehouseApi } from '../../service/api'
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types'
import { RootStackParamList } from '../../types/navigationTypes'
import { AddCommodity, Manager } from '../../types/entities'
import Toast from 'react-native-toast-message'
import Edit from '../../assets/Edit'
import { FileType, UploadMultipleFiles } from '../../service/fileupload'
import { SafeAreaView } from 'react-native-safe-area-context'
type DetailsScreenProps = NativeStackScreenProps<
    RootStackParamList,
    'WarehouseDetailOwner'
>;
const WarehouseDetailsOwner: React.FC<DetailsScreenProps> = ({ navigation, route }) => {
    const { warehouse } = route.params;
    console.log(warehouse?._id);
    const [menu, setMenu] = useState<boolean>(false);
    const [notification, setNotification] = useState<boolean>(false);
    const [isVisible, setIsVisible] = useState<boolean | undefined>(false);
    const [isClickedCommodity, setIsClickedCommodity] = useState<boolean | undefined>(false);
    const [SelectedCommodity, setSelectedCommodity] = useState<string>('');
    const [SelectedWeight, setSelectedWeight] = useState<number>(0);
    const [SelectedPriceperDay, setSelectedPriceperDay] = useState<number>(0);
    const [Manager, setManager] = useState<Manager>();
    const [commodities, setCommodities] = useState<AddCommodity[] | []>([])
    const [mainPhotos, setMainPhotos] = useState<FileType[]>([]);
    const [otherPhotos, setOtherPhotos] = useState<FileType[]>([]);
    const [wdraCertificate, setWdraCertificate] = useState<FileType[]>([]);

    const pickImage = async (setImages: React.Dispatch<React.SetStateAction<FileType[]>>) => {
        let result = await Imagepicker.launchImageLibrary({
            mediaType: 'photo',
            selectionLimit: 5
        });

        if (!result.didCancel && result.assets) {
            const files = result.assets.map(asset => ({
                uri: asset.uri || "",
                type: asset.type || "",
                name: asset.fileName || "",
                height:720,
                width:720
            }));
            console.log(files);
            setImages(files);
        }
    };

    const handleUpload = async() => {
        const files = {
            main_photos: mainPhotos,
            other_photos: otherPhotos,
            wdra_certificate: wdraCertificate,
        };

        await UploadMultipleFiles(warehouse?._id || "", files);
    };

    const getManager = async () => {
        try {
            const res = await warehouseApi.getWarehouseManager(warehouse?._id);
            console.log(res, 100);
            setManager(res)
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        getManager();
    }, [])

    const Commodities = [
        { commodity: 'Bajra', code: 'BJ1', iso: 'BJF1' },
        { commodity: 'Wheat', code: 'WH1', iso: 'WHF1' },
        { commodity: 'Ajwain', code: 'AJ1', iso: 'AJF1' },
        { commodity: 'Rice', code: 'RC1', iso: 'RCF1' },
        { commodity: 'Jowar', code: 'JW1', iso: 'JWF1' },
        { commodity: 'Bajra', code: 'BJ1', iso: 'BJF1' },
        { commodity: 'Wheat', code: 'WH1', iso: 'WHF1' },
        { commodity: 'Ajwain', code: 'AJ1', iso: 'AJF1' },
        { commodity: 'Rice', code: 'RC1', iso: 'RCF1' },
        { commodity: 'Jowar', code: 'JW1', iso: 'JWF1' },
    ];

    const handleMenu = () => {
        setMenu(!menu);
    };

    const handleBulkAddCommodities = async (commodities: AddCommodity[]) => {
        console.log("Data in add commodity :", commodities);
        if (commodities.length == 1) {
            console.log("Data in add commodity :", commodities);
            try {
                const response = await warehouseApi.updateItemsInWarehouse({
                    "name": SelectedCommodity,
                    "weight": SelectedWeight.toString(),
                    "price_perday": SelectedPriceperDay,
                    "isActive": true,
                    "isArchived": false
                }, warehouse?._id || '');
                console.log(response, 100);
                if (response.data) {
                    console.log(response.data);
                    Toast.show({
                        type: 'success',
                        text1: 'Success',
                        text2: 'Commodities added successfully',
                    })
                    navigation.goBack();
                }
            } catch (error: any) {
                console.error(error);
            }
        }
        try {
            const promises = commodities.map((commodity) =>
                warehouseApi.updateItemsInWarehouse(commodity, warehouse?._id || '')
            );
            const responses = await Promise.all(promises);
            responses.forEach((response, index) => {
                console.log(`Response for commodity ${index}:`, response.data);
            });
            if (responses.length > 0) {
                console.log(responses);
                Toast.show({
                    type: 'success',
                    text1: 'Success',
                    text2: 'Commodities added successfully',
                })
                navigation.goBack();
            }
        } catch (error: any) {
            console.error(error);
        }
    };

    useEffect(() => {
        console.log("otherPhotos updated:", otherPhotos);
      }, [otherPhotos]);

      useEffect(() => {
        console.log("MainPhotos updated:", mainPhotos);
      }, [otherPhotos]);

    const handleNotification = () => {
        setNotification(!notification);
    };
    //const navigation = useNavigation<NavigationProp<Record<string, object>>>();

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <HeaderComponent title={'Add warehouse details'} />
            <ScrollView scrollEnabled={!isClickedCommodity}>
                <View style={{ marginHorizontal: 16, height: 1133 }}>
                    <View style={{ alignItems: 'center' }}>
                        <View style={{ alignItems: 'center' }}>
                            <View>
                                <Text style={[textStyles.headingH6_5, { color: 'black' }]}>{warehouse?.warehouse_name}</Text>
                            </View>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <View style={{ padding: 5 }}><Location /></View>
                                <Text style={[textStyles.bodyB3, { color: 'black' }]}>{`${warehouse?.locality_area} ${warehouse?.State}`}</Text>
                            </View>
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 24 }}>
                        <Text style={[textStyles.headingH7, { color: 'black' }]}>{'Warehouse manager'}</Text>
                        <Text style={[textStyles.bodyB2, { color: 'black' }]}>{Manager?.name || '+'}</Text>
                        <TouchableOpacity style={{
                            //marginRight:20
                        }} onPress={() => {
                            navigation.navigate('editManager', {
                                warehouse: warehouse
                            })
                        }}>
                            <Edit />
                        </TouchableOpacity>

                    </View>
                    <View style={{ gap: 24, flexDirection: 'row', marginTop: 24 }}>
                        <View style={{ borderRadius: 8, gap: 8, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#FFE4F2', alignItems: 'center' }}>
                            <Text style={[textStyles.bodyTable, { color: '#1C1C1C', width: 70 }]}>Total capacity</Text>
                            <Text style={[textStyles.headingH7, { color: '#1C1C1C' }]}>{warehouse?.total_capacity}</Text>
                        </View>
                        <View style={{ borderRadius: 8, gap: 8, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#C8FFF5', alignItems: 'center' }}>
                            <Text style={[textStyles.bodyTable, { color: '#1C1C1C', width: 65 }]}>Filled capacity</Text>
                            <Text style={[textStyles.headingH7, { color: '#1C1C1C' }]}>{warehouse?.filled_capacity}</Text>
                        </View>
                        <View style={{ borderRadius: 8, gap: 8, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#FFE3AC', alignItems: 'center' }}>
                            <Text style={[textStyles.bodyTable, { color: '#1C1C1C', width: 78 }]}>Remaining capacity</Text>
                            <Text style={[textStyles.headingH7, { color: '#1C1C1C' }]}>{warehouse?.remainingCapacity}</Text>
                        </View>
                    </View>
                    <ScrollView style={{ gap: 16, marginTop: 24 }}>
                        <Text style={[textStyles.headingH6_5, { color: '#1C1C1C' }]}>warehouse photos</Text>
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
                                style={[textStyles.headingH7, {
                                    color: 'black',
                                }]}>
                                Main photos
                            </Text>
                            <Text
                                style={[textStyles.bodyB3, {
                                    color: '#707371',
                                }]}>
                                File format : JPG, PNG
                            </Text>
                            <View style={{ width: '42%' }}>
                                <ButtonWithAutoWidth
                                    text="  Upload"
                                    role="iButton"
                                    component={() => <ArrowUpload />}
                                    txtcolor="#FFFFFF"
                                    bgcolor="#0C447D"
                                    borderColor="#0C447D"
                                    onPress={() => pickImage(setMainPhotos)}
                                />
                            </View>
                            <View style={{
                                display:'flex',
                                padding:10,
                                flexDirection:'row'
                            }}>
                            {/* {mainPhotos.map((photo, index) => (
                                <Image key={index} source={{ uri: photo.uri }} style={{ width: 100, height: 100 }} />
                            ))} */}
                            </View>
                            
                            {/* {otherPhotos.map((photo, index) => (
                                <Image key={index} source={{ uri: photo.uri }} style={{ width: 100, height: 100 }} />
                            ))}
                            {wdraCertificate.map((photo, index) => (
                                <Image key={index} source={{ uri: photo.uri }} style={{ width: 100, height: 100 }} />
                            ))} */}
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
                                style={[textStyles.headingH7, {
                                    color: 'black',
                                }]}>
                                Other photos
                            </Text>
                            <Text
                                style={[textStyles.bodyB3, {
                                    color: '#707371',
                                }]}>
                                File format : JPG, PNG
                            </Text>
                            <View style={{ width: '42%' }}>
                                <ButtonWithAutoWidth
                                    text="  Upload"
                                    role="iButton"
                                    component={() => <ArrowUpload />}
                                    txtcolor="#FFFFFF"
                                    bgcolor="#0C447D"
                                    borderColor="#0C447D"
                                    onPress={() => {
                                        pickImage(setOtherPhotos);
                                        //console.log("otherPhotos:",otherPhotos);
                                    }}
                                />
                            </View>

                            <View style={{
                                display:'flex',
                                padding:10,
                                flexDirection:'row'
                            }}>
                            {/* {otherPhotos.map((photo, index) => (
                                <Image key={index} source={{ uri: photo.uri }} style={{ width: '50%', height: '50%' }} />
                            ))} */}
                            </View>
                        </View>

                        <View style={{ width: '42%' }}>
                                <ButtonWithAutoWidth
                                    text="  Upload"
                                    role="iButton"
                                    component={() => <ArrowUpload />}
                                    txtcolor="#FFFFFF"
                                    bgcolor="#0C447D"
                                    borderColor="#0C447D"
                                    onPress={() => 
                                        handleUpload()}
                                />
                            </View>
                    </ScrollView>
                    <View style={{ gap: 16, marginTop: 24 }}>
                        <Text style={[textStyles.headingH6, { color: '#1C1C1C' }]}>Add new commodity</Text>
                        <View >
                            <TouchableOpacity
                                style={{
                                    borderWidth: 0.5,
                                    borderRadius: 8,
                                    height: 56,
                                    paddingHorizontal: 12,
                                    paddingVertical: 16,
                                    flexDirection: 'row',
                                    alignItems: 'center'
                                }}
                                onPress={() => {
                                    setIsClickedCommodity(!isClickedCommodity)
                                }}>
                                <View style={{ justifyContent: 'center', marginLeft: 14, marginRight: 7.5 }}>
                                    <Commodity />
                                </View>
                                <View>
                                    {SelectedCommodity == '' ? null : <Text style={textStyles.bodyB4}>Commodity</Text>}
                                    <Text style={SelectedCommodity == '' ? textStyles.bodyB3 : [textStyles.headingH8, { color: 'black' }]}>
                                        {SelectedCommodity == '' ? 'Commodity' : SelectedCommodity}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                            {isClickedCommodity ? (
                                <ScrollView
                                    showsVerticalScrollIndicator={false}
                                    style={styles.commodityScrollView}>
                                    {Commodities.map((item, index) => (
                                        <TouchableOpacity
                                            key={index}
                                            style={{
                                                width: '100%',
                                                borderRadius: 8,
                                                height: 50,
                                                justifyContent: 'center',
                                            }}
                                            onPress={() => {
                                                setSelectedCommodity(item.commodity);
                                                setIsClickedCommodity(!isClickedCommodity);
                                            }}>
                                            <Text style={{ fontWeight: 'bold', paddingLeft: 20 }}>
                                                {item.commodity}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </ScrollView>
                            ) : (
                                <></>
                            )}
                        </View>
                        <View style={{ gap: 4 }}>
                            <View style={{ borderBottomWidth: 1, borderColor: '#E0E1E1', flexDirection: 'row', height: 62 }}>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 80, alignItems: 'center', justifyContent: 'center' }}>
                                    {/* <CheckBox /> */}
                                </View>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 124, alignItems: 'center', justifyContent: 'center' }}>
                                    <Text style={[textStyles.headingH7, { color: '#000000', width: 92, height: 38, textAlign: 'center' }]}>Available options</Text>
                                </View>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 124, alignItems: 'center', justifyContent: 'center' }}>
                                    <Text style={[textStyles.headingH7, { color: '#000000', width: 90, height: 41, textAlign: 'center' }]}>Set price per day</Text>
                                </View>
                            </View>
                            <View style={{ borderBottomWidth: 1, borderColor: '#E0E1E1', flexDirection: 'row', height: 62 }}>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 80, alignItems: 'center', justifyContent: 'center' }}>
                                    <CheckBox onPress={() => setSelectedWeight(25)} />
                                </View>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 124, alignItems: 'center', justifyContent: 'center' }}>
                                    <Text style={[textStyles.bodyB3, { color: '#000000', width: 35, height: 21, textAlign: 'center' }]}>25 kg</Text>
                                </View>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 124, alignItems: 'center', justifyContent: 'center' }}>
                                    <TextInput inputMode='numeric' onChangeText={(text) => {
                                        setSelectedPriceperDay(parseInt(text))
                                    }} maxLength={4} style={[textStyles.bodyB3, { borderWidth: 2, width: 56, height: 32, borderRadius: 4, borderColor: '#86A2BE', textAlign: 'center' }]}></TextInput>
                                </View>
                            </View>
                            <View style={{ borderBottomWidth: 1, borderColor: '#E0E1E1', flexDirection: 'row', height: 62 }}>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 80, alignItems: 'center', justifyContent: 'center' }}>
                                    <CheckBox onPress={() => setSelectedWeight(50)} />
                                </View>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 124, alignItems: 'center', justifyContent: 'center' }}>
                                    <Text style={[textStyles.bodyB3, { color: '#000000', width: 35, height: 21, textAlign: 'center' }]}>50 kg</Text>
                                </View>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 124, alignItems: 'center', justifyContent: 'center' }}>
                                    <TextInput inputMode='numeric' maxLength={4} style={[textStyles.bodyB3, { borderWidth: 2, width: 56, height: 32, borderRadius: 4, borderColor: '#86A2BE', textAlign: 'center' }]} onChangeText={(text) => {
                                        setSelectedPriceperDay(parseInt(text))
                                    }}></TextInput>
                                </View>
                            </View>
                            <View style={{ borderBottomWidth: 1, borderColor: '#E0E1E1', flexDirection: 'row', height: 62 }}>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 80, alignItems: 'center', justifyContent: 'center' }}>
                                    <CheckBox onPress={() => setSelectedWeight(75)} />
                                </View>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 124, alignItems: 'center', justifyContent: 'center' }}>
                                    <Text style={[textStyles.bodyB3, { color: '#000000', width: 35, height: 21, textAlign: 'center' }]}>75 kg</Text>
                                </View>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 124, alignItems: 'center', justifyContent: 'center' }}>
                                    <TextInput inputMode='numeric' maxLength={4} style={[textStyles.bodyB3, { borderWidth: 2, width: 56, height: 32, borderRadius: 4, borderColor: '#86A2BE', textAlign: 'center' }]} onChangeText={(text) => {
                                        setSelectedPriceperDay(parseInt(text))
                                    }}></TextInput>
                                </View>
                            </View>

                            <View style={{ borderBottomWidth: 1, borderColor: '#E0E1E1', flexDirection: 'row', height: 62 }}>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 80, alignItems: 'center', justifyContent: 'center' }}>
                                    <CheckBox onPress={() => setSelectedWeight(100)} />
                                </View>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 124, alignItems: 'center', justifyContent: 'center' }}>
                                    <Text style={[textStyles.bodyB3, { color: '#000000', width: 35, height: 21, textAlign: 'center' }]}>100 kg</Text>
                                </View>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 124, alignItems: 'center', justifyContent: 'center' }}>
                                    <TextInput inputMode='numeric' maxLength={4} style={[textStyles.bodyB3, { borderWidth: 2, width: 56, height: 32, borderRadius: 4, borderColor: '#86A2BE', textAlign: 'center' }]} onChangeText={(text) => {
                                        setSelectedPriceperDay(parseInt(text))
                                    }}></TextInput>
                                </View>
                            </View>

                            {/* <View style={{ borderBottomWidth: 1, borderColor: '#E0E1E1', flexDirection: 'row', height: 62 }}>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 80, alignItems: 'center', justifyContent: 'center' }}>
                                    <CheckBox onPress={()=>setSelectedWeight(100)} />
                                </View>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 124, alignItems: 'center', justifyContent: 'center' }}>
                                    <Text style={[textStyles.bodyB3, { color: '#000000', width: 35, height: 21, textAlign: 'center' }]}>100 kg</Text>
                                </View>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 124, alignItems: 'center', justifyContent: 'center' }}>
                                    <TextInput inputMode='numeric' maxLength={4} style={[textStyles.bodyB3, { borderWidth: 2, width: 56, height: 32, borderRadius: 4, borderColor: '#86A2BE', textAlign: 'center' }]} onChangeText={(text)=>{
                                        setSelectedPriceperDay(parseInt(text))
                                    }}></TextInput>
                                </View>
                            </View> */}
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                            <TouchableOpacity onPress={() => {
                                console.log(commodities);
                                setCommodities((prev) => [
                                    ...prev,
                                    {
                                        "name": SelectedCommodity,
                                        "weight": SelectedWeight.toString(),
                                        "price_perday": SelectedPriceperDay,
                                        "isActive": true,
                                        "isArchived": false
                                    }
                                ]);
                                Toast.show({
                                    type: 'info',
                                    text1: 'Add another commodity'
                                })
                                setIsClickedCommodity(true)
                            }} style={{ width: 40, height: 40, backgroundColor: '#0C447D', alignItems: 'center', justifyContent: 'center', borderRadius: 24 }}><Plus props={undefined} color={'#fff'} /></TouchableOpacity>
                            <Text style={[textStyles.headingH6_5, { color: 'black' }]}>{'Add another commodity'}</Text>
                        </View>


                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', }}>

                            <View style={{ width: '48%' }}>
                                <ButtonWithAutoWidth role='iButton' text='Cancel' borderColor='#07294B' txtcolor='#07294B' onPress={() => navigation.goBack()} />
                            </View>
                            <View style={{ width: '48%' }}>
                                <ButtonWithAutoWidth role='iButton' text='Save' bgcolor='#0C447D' borderColor='#0C447D' txtcolor='#FFFFFF' onPress={() => handleBulkAddCommodities(commodities)} />
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>
            <Modal
                animationType="fade"
                transparent={true}
                visible={isVisible}
                onRequestClose={() => setIsVisible(false)}>
                <View
                    style={{
                        backgroundColor: '#5E5E5EB2',
                        width: '100%',
                        height: '100%',
                    }}></View>
                <View style={styles.modalContainer}>
                    <View style={styles.modalTitle}>
                        <Text
                            style={[textStyles.headingH6, {
                                color: '#1C1C1C',
                            }]}>
                            Select photos
                        </Text>
                    </View>
                    <TouchableOpacity
                        onPress={() => setIsVisible(false)}
                        style={styles.DissmissBotton}>
                        <Dissmiss />
                    </TouchableOpacity>
                    <View style={styles.optionPosition}>
                        <TouchableOpacity style={styles.option} onPress={() => { }}>
                            <Text style={[textStyles.headingH7, { color: '#1C1C1C' }]}>Gallery</Text>
                            <Text style={[textStyles.bodyB3, { color: '#707371' }]}>Choose an existing file</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.option} onPress={() => { }}>
                            <Text style={[textStyles.headingH7, { color: '#1C1C1C' }]}>Camera</Text>
                            <Text style={[textStyles.bodyB3, { color: '#707371' }]}>Take a picture</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

        </SafeAreaView>
    )
}

export default WarehouseDetailsOwner

const styles = StyleSheet.create({
    DissmissBotton: {
        // backgroundColor: 'pink',
        position: 'absolute',
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
        right: 24,
        top: 24,
    },
    modalContainer: {
        width: 312,
        height: 232,
        top: 257,
        left: 24,
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        // alignItems: 'center',
        position: 'absolute',
    },
    modalTitle: {
        position: 'absolute',
        width: 181,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
        left: 65,
        top: 24,
    },
    optionPosition: {
        top: 70,
        marginHorizontal: '10%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    option: {
        width: '100%',
        borderRadius: 8,
        height: 55,
        justifyContent: 'center',
        // backgroundColor: 'pink',
    },
    commodityScrollView: {
        backgroundColor: 'white',
        width: '100%',
        zIndex: 1,
        position: 'absolute',
        top: '105%',
        // left: '5%',
        height: 253,
        borderWidth: 0.5,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 5, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
})