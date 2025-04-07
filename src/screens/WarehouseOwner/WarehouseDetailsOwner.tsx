import { Alert, FlatList, Image, Modal, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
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
import { getAllBanks, getallCommodity, warehouseApi } from '../../service/api'
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types'
import { RootStackParamList } from '../../types/navigationTypes'
import { AddCommodity, Manager } from '../../types/entities'
import Toast from 'react-native-toast-message'
import Edit from '../../assets/Edit'
import { FileType, UploadMultipleFiles } from '../../service/fileupload'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import CustomCheckBox from '../../components/customCheckBox'
import DropdownInput from '../../components/Dropdown'
import Cross from '../../assets/Cross'
import Gallery from '../../assets/Gallery'
import Camera from '../../assets/Camera'
import ListManager from './ListManager'
import TakePhoto from '../../assets/TakePhoto'
import CustomText from '../../components/Customtext'
import { useTranslation } from 'react-i18next'
import Add from '../../assets/Add'
import AddManager from '../../assets/AddManager'
import { PERMISSIONS, request, RESULTS } from 'react-native-permissions'
type DetailsScreenProps = NativeStackScreenProps<
    RootStackParamList,
    'WarehouseDetailOwner'
>;

interface WeightPrice {
    weight: number;
    price: string;
}

interface Commodity {
    name: string;
    weightsAndPrices: WeightPrice[];
}
const WarehouseDetailsOwner: React.FC<DetailsScreenProps> = ({ navigation, route }) => {
    const { warehouse } = route.params;
    //console.log(warehouse?.Commodity[0].price_perday);

    const { t } = useTranslation();
    console.log(warehouse?._id);
    const [menu, setMenu] = useState<boolean>(false);
    const [notification, setNotification] = useState<boolean>(false);
    const [isVisible, setIsVisible] = useState<boolean | undefined>(false);
    const [isDeleteVisible, setIsDeleteVisible] = useState<boolean | undefined>(false);
    const [isClickedCommodity, setIsClickedCommodity] = useState<boolean | undefined>(false);
    const [SelectedCommodity, setSelectedCommodity] = useState<string>('');
    const [SelectedCommodityObject, setSelectedCommodityObject] = useState([]);
    const [SelectedWeight, setSelectedWeight] = useState<number>(0);
    const [selectAll, setSelectAll] = useState<boolean>(false);
    const [Manager, setManager] = useState<Manager>();
    const [weightsAndPrices, setWeightsAndPrices] = useState<WeightPrice[]>([]);
    const [commodities, setCommodities] = useState<Commodity[]>([]);
    const [mainPhotos, setMainPhotos] = useState<FileType[]>([]);
    const [otherPhotos, setOtherPhotos] = useState<FileType[]>([]);
    const [wdraCertificate, setWdraCertificate] = useState<FileType[]>([]);
    const [warehouselogo, setWarehouselogo] = useState<FileType[]>([]);
    const [photoType, setPhotoType] = useState<'main' | 'other' | null>(null);
    const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
    const [selectedBank, setSelectedBank] = useState<string[] | [] | "">([])
    const [Banks, setBanks] = useState<any>([])
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [Commodities, setcommodities] = useState([])

    useEffect(() => {
        const getData = async () => {
            const commodities = await getallCommodity();
            setcommodities(commodities)
            console.log("hello :", commodities);
        }
        getData();
    }, []);

    // Function to open modal for mainPhotos
    const openMainPhotosModal = () => {
        setPhotoType('main');
        setIsVisible(true);
    };

    // Function to open modal for otherPhotos
    const openOtherPhotosModal = () => {
        setPhotoType('other');
        setIsVisible(true);
    };

    const requestPermissions = async () => {
        if (Platform.OS === 'ios') {
            const photoPermission = await request(PERMISSIONS.IOS.PHOTO_LIBRARY);
            const cameraPermission = await request(PERMISSIONS.IOS.CAMERA);

            if (
                photoPermission !== RESULTS.GRANTED ||
                cameraPermission !== RESULTS.GRANTED
            ) {
                Alert.alert('Permissions required', 'Camera and photo library access are needed.');
                return false;
            }
        }
        return true;
    };

    const pickImage = async (limit?: number) => {
        const hasPermission = await requestPermissions();
        if (!hasPermission) return;
      
        ImagePicker.launchImageLibrary(
          {
            mediaType: 'photo',
            selectionLimit: limit || 5,
          },
          response => {
            if (response.didCancel) return;
            if (response.assets) {
              const files = response.assets.map(asset => ({
                uri: asset.uri || '',
                type: asset.type || '',
                name: asset.fileName || '',
                height: 720,
                width: 720,
              }));
              setImages(files);
            }
          }
        );
      };
      

    const takePhoto = async () => {
        const hasPermission = await requestPermissions();
        if (!hasPermission) return;

        ImagePicker.launchCamera(
            {
                mediaType: 'photo',
            },
            response => {
                if (response.didCancel) return;
                if (response.assets) {
                    const files = response.assets.map(asset => ({
                        uri: asset.uri || '',
                        type: asset.type || '',
                        name: asset.fileName || '',
                        height: 720,
                        width: 720,
                    }));
                    setImages(files);
                }
            }
        );
    };


    const removeImage = () => {
        if (photoType === 'main') {
            setMainPhotos((prevPhotos) => prevPhotos.filter(photo => photo.uri !== selectedPhoto));
        } else if (photoType === 'other') {
            setOtherPhotos((prevPhotos) => prevPhotos.filter(photo => photo.uri !== selectedPhoto));
        } else {
            setWarehouselogo([])
        }
        setIsDeleteVisible(false);
    };



    const handleUpload = async () => {
        if (!warehouse?._id) {
            console.error("Warehouse ID is missing.");
            return;
        }

        const files = {
            main_photo: mainPhotos.length > 0 ? mainPhotos : [],
            other_photo: otherPhotos.length > 0 ? otherPhotos : [],
            wdra_certificate: wdraCertificate.length > 0 ? wdraCertificate : [],
            logo: warehouselogo.length > 0 ? [warehouselogo[0]] : []
        };

        console.log("Uploading files:", files);

        try {
            const response = await UploadMultipleFiles(warehouse._id, files);

            if (!response || response.status === 500) {
                throw new Error("Upload failed: No valid response from server");
            }

            console.log("Upload successful:", response);

            // Clear state after successful upload
            setMainPhotos([]);
            setOtherPhotos([]);
            setWdraCertificate([]);
            setWarehouselogo([]);

        } catch (error: any) {
            console.error("Upload failed:", error?.response?.data || error.message || error);
        }
    };





    const openDeleteModal = (photoUri: string, type: 'main' | 'other') => {
        setSelectedPhoto(photoUri);
        setPhotoType(type);
        setIsDeleteVisible(true);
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

    const getBanks = async () => {
        try {
            const res = await getAllBanks();
            console.log(res, 100);
            setBanks(res.data.data);
        } catch (error) {
            console.error(error)
        }
    }

    useEffect(() => {
        getManager();
        getBanks();
    }, [])

    useEffect(() => {
        setWeightsAndPrices([]);
        if (SelectedCommodity !== '' && warehouse?.Commodity?.length! > 0) {
            const commodity = warehouse?.Commodity.find(c => c.name.toLocaleLowerCase() === SelectedCommodity)
            console.log(commodity, 100);
            if (commodity) {
                setWeightsAndPrices(commodity?.price_perday);
            }
        }

    }, [SelectedCommodity])



    const IndianBanks = [
        { bank: 'State Bank of India', code: 'SBI', iso: 'SBIN' },
        { bank: 'HDFC Bank', code: 'HDFC', iso: 'HDFB' },
        { bank: 'ICICI Bank', code: 'ICICI', iso: 'ICIC' },
        { bank: 'Axis Bank', code: 'AXIS', iso: 'AXIS' },
        { bank: 'Punjab National Bank', code: 'PNB', iso: 'PNB1' },
        // { bank: 'Bank of Baroda', code: 'BOB', iso: 'BOB1' },
    ];


    const handleMenu = () => {
        setMenu(!menu);
    };

    useEffect(() => {

    }, []);

    const handleSelectAll = (checked: boolean) => {
        setSelectAll(checked);

        if (checked) {
            // Get all weights from SelectedCommodity.bags or fallback to default
            const allWeights = (SelectedCommodity ?
                SelectedCommodityObject.bags.map((bag: any) => parseInt(bag.replace("kg", ""))) :
                [25, 50, 75, 100]
            ).map((weight: number) => {
                // Check if the weight already exists in the current state
                const existingEntry = weightsAndPrices.find(entry => entry.weight == weight);

                return {
                    weight,
                    price: existingEntry?.price || '', // Retain existing price or reset to empty
                };
            });

            setWeightsAndPrices(allWeights);
        } else {
            // Unselect all by retaining weights with existing prices
            const resetWeights = weightsAndPrices.map(entry => ({
                weight: entry.weight,
                price: entry.price || '', // Keep prices only if they exist
            }));

            setWeightsAndPrices(resetWeights);
        }
    };



    const handleWeightChange = (weight: number, checked: boolean) => {
        if (checked) {
            setWeightsAndPrices(prev => [...prev, { weight, price: '' }]);
            console.log(weightsAndPrices);

        } else {
            setWeightsAndPrices(prev => prev.filter(wp => wp.weight != weight));
        }
    };

    const handlePriceChange = (weight: number, price: string) => {
        setWeightsAndPrices(prev => prev.map(wp => wp.weight == weight ? { ...wp, price: price } : wp));
    };

    const addCommodity = () => {
        setSelectAll(false)
        setCommodities((prev) => [
            ...prev,
            {
                name: SelectedCommodity,
                weightsAndPrices
            }
        ]);
        console.log(commodities);

        setSelectedCommodity('');
        setSelectedCommodityObject([])
        setWeightsAndPrices([]);
    };

    const handleBulkAddCommodities = async () => {
        console.log(weightsAndPrices);

        try {
            if (selectedBank.length > 0) {
                console.log('Hello');
                for (const item of selectedBank) {
                    console.log(item);

                    await warehouseApi.AddBank(item, warehouse?._id!)
                }

            }
            for (const wp of weightsAndPrices) {
                const payload = {
                    name: SelectedCommodity,
                    weight: wp.weight.toString(),
                    price_perday: parseFloat(wp.price),
                    isActive: true,
                    isArchived: false
                };
                const response = await warehouseApi.updateItemsInWarehouse(payload, warehouse?._id || '');
                if (response) {
                    console.log(`Added ${SelectedCommodity} with weight ${wp.weight} and price ${wp.price}`);
                }
            }

            if (commodities.length < 1) {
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
        if (commodities.length >= 1) {
            try {
                for (const commodity of commodities) {
                    for (const wp of commodity.weightsAndPrices) {
                        const payload = {
                            name: commodity.name,
                            weight: wp.weight.toString(),
                            price_perday: parseFloat(wp.price),
                            isActive: true,
                            isArchived: false
                        };
                        const response = await warehouseApi.updateItemsInWarehouse(payload, warehouse?._id || '');
                        if (response) {
                            console.log(`Added ${commodity.name} with weight ${wp.weight} and price ${wp.price}`);
                        }
                    }
                }


                Toast.show({
                    type: 'success',
                    text1: 'Success',
                    text2: 'Commodities added successfully',
                });
                navigation.goBack();
            } catch (error: any) {
                console.error(error.response.data.error);
            }
        }
    };


    const handleNotification = () => {
        setNotification(!notification);
    };

    const role = useSelector((state: RootState) => state.user.role);

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <HeaderComponent title={t('Add warehouse details')} />
            <ScrollView scrollEnabled={!isClickedCommodity}>
                <View style={{ marginHorizontal: 16, height: '100%' }}>
                    <View style={{ alignItems: 'center' }}>
                        <View style={{ alignItems: 'center' }}>
                            <View>
                                <Text style={[textStyles.headingH6_5, { color: 'black' }]}>{warehouse?.warehouse_name}</Text>
                            </View>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <View style={{ padding: 5 }}><Location /></View>
                                <Text style={[textStyles.bodyB3, { color: 'black' }]}>{`${warehouse?.locality_area} ${warehouse?.State || warehouse?.city}`}</Text>
                            </View>
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 24 }}>
                        <Text style={[textStyles.headingH7, { color: 'black' }]}>{t('Warehouse manager')}</Text>

                        {Manager?.firstName ? (
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Text style={[textStyles.bodyB2, { color: 'black' }]}>{Manager.firstName}  </Text>
                                <TouchableOpacity
                                    onPress={() => {
                                        navigation.navigate('ListManager', {
                                            warehouse: warehouse,
                                        });
                                    }}
                                >
                                    <Edit />
                                </TouchableOpacity>
                            </View>
                        ) : (
                            role !== 'manager' && (
                                <View style={{ width: '32%' }}>
                                    <ButtonWithAutoWidth
                                        text="  Add"
                                        role="iButton"
                                        component={() => <AddManager />}
                                        txtcolor="#FFFFFF"
                                        bgcolor="#0C447D"
                                        borderColor="#0C447D"
                                        onPress={() => {
                                            navigation.navigate('ListManager', {
                                                warehouse: warehouse,
                                            });
                                        }}
                                    />
                                </View>
                            )
                        )}
                    </View>
                    <View style={{ gap: 24, flexDirection: 'row', marginTop: 24 }}>
                        <View style={{ borderRadius: 8, gap: 8, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#FFE4F2', alignItems: 'center' }}>
                            <CustomText translationKey='Total capacity' style={[textStyles.bodyTable, { color: '#1C1C1C', width: 70 }]} />
                            <Text style={[textStyles.headingH7, { color: '#1C1C1C' }]}>{warehouse?.total_capacity}</Text>
                        </View>
                        <View style={{ borderRadius: 8, gap: 8, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#C8FFF5', alignItems: 'center' }}>
                            <CustomText translationKey='Filled capacity' style={[textStyles.bodyTable, { color: '#1C1C1C', width: 65 }]} />
                            <Text style={[textStyles.headingH7, { color: '#1C1C1C' }]}>{warehouse?.filled_capacity}</Text>
                        </View>
                        <View style={{ borderRadius: 8, gap: 8, paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#FFE3AC', alignItems: 'center' }}>
                            <CustomText translationKey='Remaining capacity' style={[textStyles.bodyTable, { color: '#1C1C1C', width: 78 }]} />
                            <Text style={[textStyles.headingH7, { color: '#1C1C1C' }]}>{warehouse?.remainingCapacity}</Text>
                        </View>
                    </View>
                    <FlatList
                        ListHeaderComponent={
                            <Text style={[textStyles.headingH6_5, { color: '#1C1C1C', marginBottom: 10, marginTop: 20 }]}>
                                {t("Warehouse Logo")}
                            </Text>
                        }
                        data={warehouselogo}
                        keyExtractor={(item, index) => index.toString()}
                        numColumns={5}
                        renderItem={({ item }) => (
                            <View style={{ marginRight: 12, position: 'relative' }}>
                                <Image source={{ uri: item.uri }} style={{ width: 56, height: 56, borderRadius: 4 }} />
                                <TouchableOpacity
                                    style={{
                                        position: 'absolute',
                                        top: -5,
                                        right: -5,
                                        borderRadius: 50,
                                        padding: 3,
                                        zIndex: 1,
                                    }}
                                    onPress={() => setIsDeleteVisible(true)}
                                >
                                    <Cross color={'white'} />
                                </TouchableOpacity>
                            </View>
                        )}
                        ListFooterComponent={
                            warehouselogo.length === 0 ? (
                                <View style={{
                                    alignItems: 'center',
                                    height: 137,
                                    gap: 8,
                                    paddingHorizontal: 12,
                                    paddingVertical: 16,
                                    borderStyle: 'dashed',
                                    borderWidth: 1,
                                    borderColor: '#86A2BE',
                                    borderRadius: 8,
                                    marginVertical: 4,
                                }}>
                                    <Text style={[textStyles.headingH7, { color: 'black' }]}>{t("Warehouse Logo")}</Text>
                                    <Text style={[textStyles.bodyB3, { color: '#707371' }]}>{t("File format: JPG, PNG")}</Text>
                                    <View style={{ width: '42%' }}>
                                        <ButtonWithAutoWidth
                                            text="  Upload"
                                            role="iButton"
                                            component={() => <ArrowUpload />}
                                            txtcolor="#FFFFFF"
                                            bgcolor="#0C447D"
                                            borderColor="#0C447D"
                                            onPress={() => {
                                                setPhotoType(null);
                                                setIsVisible(true);
                                            }}
                                        />
                                    </View>
                                </View>
                            ) : null
                        }
                        contentContainerStyle={{ flexGrow: 1 }}
                    />

                    <ScrollView style={{ gap: 16, marginTop: 24 }}>
                        <CustomText translationKey='warehouse photos' style={[textStyles.headingH6_5, { color: '#1C1C1C' }]} />
                        <View>
                            {/* Main Photos Section */}
                            {mainPhotos.length > 0 ? (
                                <FlatList
                                    data={mainPhotos}
                                    keyExtractor={(item, index) => index.toString()}
                                    numColumns={5}
                                    nestedScrollEnabled={true}
                                    renderItem={({ item, index }) => (
                                        <View style={{ marginRight: 12, position: 'relative' }}>
                                            <Image
                                                source={{ uri: item.uri }}
                                                style={{ width: 56, height: 56, borderRadius: 4 }}
                                            />
                                            <TouchableOpacity
                                                style={{
                                                    position: 'absolute',
                                                    top: -5,
                                                    right: -5,
                                                    //backgroundColor: 'gray',
                                                    borderRadius: 50,
                                                    padding: 3,
                                                    zIndex: 1,
                                                }}
                                                onPress={() => openDeleteModal(item.uri, 'main')}
                                            >
                                                <Cross color={'white'} />
                                            </TouchableOpacity>
                                        </View>
                                    )}
                                    ListFooterComponent={
                                        mainPhotos.length < 5 ? (
                                            <TouchableOpacity style={styles.addIconContainer} onPress={() => openMainPhotosModal()}>
                                                <Plus color={'white'} props={undefined} />
                                                <Text style={{ marginTop: 4, fontSize: 10, color: 'white' }}>{t("Add more photos")}</Text>
                                            </TouchableOpacity>
                                        ) : null
                                    }
                                    contentContainerStyle={{ flexGrow: 1 }}
                                />
                            ) : (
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
                                        marginVertical: 4,
                                    }}
                                >
                                    <Text
                                        style={[
                                            textStyles.headingH7,
                                            {
                                                color: 'black',
                                            },
                                        ]}
                                    >
                                        {t("Main photos")}
                                    </Text>
                                    <Text
                                        style={[
                                            textStyles.bodyB3,
                                            {
                                                color: '#707371',
                                            },
                                        ]}
                                    >
                                        {t("File format: JPG, PNG")}
                                    </Text>
                                    <View style={{ width: '42%' }}>
                                        <ButtonWithAutoWidth
                                            text="  Upload"
                                            role="iButton"
                                            component={() => <ArrowUpload />}
                                            txtcolor="#FFFFFF"
                                            bgcolor="#0C447D"
                                            borderColor="#0C447D"
                                            onPress={() => openMainPhotosModal()}
                                        />
                                    </View>
                                </View>
                            )}

                            {/* Other Photos Section */}
                            {otherPhotos.length > 0 ? (
                                <FlatList
                                    data={otherPhotos}
                                    keyExtractor={(item, index) => index.toString()}
                                    numColumns={5}
                                    nestedScrollEnabled={true}
                                    renderItem={({ item, index }) => (
                                        <View style={{ marginRight: 12, position: 'relative' }}>
                                            <Image
                                                source={{ uri: item.uri }}
                                                style={{ width: 56, height: 56, borderRadius: 4 }}
                                            />
                                            <TouchableOpacity
                                                style={{
                                                    position: 'absolute',
                                                    top: -5,
                                                    right: -5,
                                                    //backgroundColor: '',
                                                    borderRadius: 50,
                                                    padding: 3,
                                                    zIndex: 1,
                                                }}
                                                onPress={() => openDeleteModal(item.uri, 'other')}
                                            >
                                                <Cross color={'white'} />
                                            </TouchableOpacity>
                                        </View>
                                    )}
                                    ListFooterComponent={
                                        otherPhotos.length < 5 ? (
                                            <TouchableOpacity style={styles.addIconContainer} onPress={() => openOtherPhotosModal()}>
                                                <Plus color={'white'} props={undefined} />
                                                <Text style={{ marginTop: 4, fontSize: 10, color: 'white' }}>{t("Add more photos")}</Text>
                                            </TouchableOpacity>
                                        ) : null
                                    }
                                    contentContainerStyle={{ flexGrow: 1 }}
                                />
                            ) : (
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
                                        marginVertical: 4,
                                    }}
                                >
                                    <Text
                                        style={[
                                            textStyles.headingH7,
                                            {
                                                color: 'black',
                                            },
                                        ]}
                                    >
                                        {t("Other photos")}
                                    </Text>
                                    <Text
                                        style={[
                                            textStyles.bodyB3,
                                            {
                                                color: '#707371',
                                            },

                                        ]}
                                    >
                                        {t("File format: JPG, PNG")}
                                    </Text>
                                    <View style={{ width: '42%' }}>
                                        <ButtonWithAutoWidth
                                            text="  Upload"
                                            role="iButton"
                                            component={() => <ArrowUpload />}
                                            txtcolor="#FFFFFF"
                                            bgcolor="#0C447D"
                                            borderColor="#0C447D"
                                            onPress={() => openOtherPhotosModal()}
                                        />
                                    </View>
                                </View>
                            )}
                        </View>

                    </ScrollView>
                    <View style={{ width: '95%', marginTop: '3%' }}>
                        <ButtonWithAutoWidth
                            text="  Upload"
                            role="iButton"
                            component={() => <ArrowUpload />}
                            txtcolor="#FFFFFF"
                            bgcolor="#0C447D"
                            borderColor="#0C447D"
                            onPress={() => {
                                handleUpload();
                                //pickImage(setOtherPhotos);
                                //console.log("otherPhotos:",otherPhotos);
                            }}
                        />
                    </View>
                    <View style={{ marginTop: 10, zIndex: 3 }}>
                        <Text style={[textStyles.headingH6, { color: '#1C1C1C', marginTop: 15, textAlign: 'left', marginBottom: 10, fontWeight: '600' }]}>{t("Select Banks")}</Text>
                        <DropdownInput
                            selectedValue={selectedBank}
                            setSelectedValue={setSelectedBank}
                            items={Banks.map((i: any) => i.bankName)}
                            label="Select Banks"
                            placeholder="Select Banks"
                            checkbox={true}
                            isOpen={openDropdown === 'banks'}
                            setIsOpen={(isOpen) => setOpenDropdown(isOpen ? 'banks' : null)}
                        />
                    </View>
                    {selectedBank !== "" && selectedBank.length > 0 && selectedBank.map((item, index) => {
                        console.log(selectedBank);
                        if (item === '') {
                            return null;
                        }
                        return (
                            <View key={index} style={{
                                width: '100%',
                                borderRadius: 8,
                                height: 50,
                                justifyContent: 'flex-start',
                                flexDirection: 'row',
                                alignItems: 'center',
                                //marginVertical: 9,
                            }}>
                                <CustomCheckBox
                                    style={{ marginLeft: 10 }}
                                    value={true}
                                // onPress={() => handleCheckboxPress(item)} // Handle toggle
                                />
                                <Text style={{ fontWeight: 'bold', paddingLeft: 8, color: "black" }}>
                                    {item}
                                </Text>
                            </View>
                        )
                    })}
                    <View style={{ gap: 10, zIndex: 2 }}>
                        <Text style={[textStyles.headingH6, { color: '#1C1C1C', marginTop: 15 }]}>{t("Add new commodity")}</Text>
                        <DropdownInput
                            selectedValue={SelectedCommodity}
                            setSelectedValue={(value) => {
                                setSelectedCommodity(value);
                                setSelectedCommodityObject(Commodities.find(commodity => commodity.name === value))

                                console.log(SelectedCommodityObject);

                            }}
                            items={Commodities.map(c => c.name)}
                            label="Commodity"
                            placeholder="Commodity"
                            icon={<Commodity />}
                        />

                        <View style={{ gap: 4 }}>
                            <View style={{ borderBottomWidth: 1, borderColor: '#E0E1E1', flexDirection: 'row', height: 62 }}>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 80, alignItems: 'center', justifyContent: 'center' }}>
                                    <CustomCheckBox
                                        value={selectAll}
                                        onPress={() => handleSelectAll(!selectAll)}
                                    />
                                </View>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 164, alignItems: 'center', justifyContent: 'center' }}>
                                    <Text style={[textStyles.headingH7, { color: '#000000', width: 92, height: 38, textAlign: 'center' }]}>{t("Available options")}</Text>
                                </View>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 164, alignItems: 'center', justifyContent: 'center' }}>
                                    <Text style={[textStyles.headingH7, { color: '#000000', width: 90, height: 41, textAlign: 'center' }]}>{t("Set price per day")}</Text>
                                </View>
                            </View>
                            {(SelectedCommodity ?
                                SelectedCommodityObject.bags.map((bag: any) => parseInt(bag.replace("kg", ""))) :
                                [25, 50, 75, 100]
                            ).map((weight: any) => {
                                const isChecked = weightsAndPrices.some(wp => wp.weight == weight);
                                console.log(isChecked);

                                return (
                                    <View key={weight} style={{ flexDirection: 'row', alignItems: 'center', borderBottomWidth: 1, borderColor: '#E0E1E1', height: 62 }}>
                                        <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 80, alignItems: 'center', justifyContent: 'center' }}>
                                            <CustomCheckBox
                                                value={isChecked}
                                                disabled={!SelectedCommodity}
                                                onPress={() => {
                                                    setSelectedWeight(weight);
                                                    handleWeightChange(weight, !isChecked);
                                                }}
                                            />
                                        </View>
                                        <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 124, alignItems: 'center', justifyContent: 'center' }}>
                                            <Text style={{ color: '#000000', width: '100%', height: 21, textAlign: 'center' }}>{weight} {t("kg")}</Text>
                                        </View>
                                        <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 124, alignItems: 'center', justifyContent: 'center', marginLeft: 10 }}>
                                            <TextInput
                                                keyboardType="decimal-pad"
                                                value={weightsAndPrices.find(wp => wp.weight == weight)?.price.toString() || ''}
                                                onChangeText={(text) => {
                                                    handlePriceChange(weight, text);
                                                }}
                                                readOnly={!isChecked}
                                                style={{ borderWidth: 2, width: 56, height: 40, borderRadius: 4, borderColor: '#86A2BE', textAlign: 'center', color: "black" }}
                                            />
                                        </View>
                                    </View>
                                );
                            })}



                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                            <TouchableOpacity onPress={() => {
                                console.log(commodities);
                                addCommodity();
                                Toast.show({
                                    type: 'info',
                                    text1: 'Add another commodity'
                                })
                                setIsClickedCommodity(true)
                            }} style={{ width: 40, height: 40, backgroundColor: '#0C447D', alignItems: 'center', justifyContent: 'center', borderRadius: 24 }}><Plus props={undefined} color={'#fff'} /></TouchableOpacity>
                            <Text style={[textStyles.headingH6_5, { color: 'black' }]}>{t('Add another commodity')}</Text>
                        </View>


                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: '10%', marginTop: '2%' }}>

                            <View style={{ width: '48%' }}>
                                <ButtonWithAutoWidth role='iButton' text='Cancel' borderColor='#07294B' txtcolor='#07294B' onPress={() => navigation.goBack()} />
                            </View>
                            <View style={{ width: '48%' }}>
                                <ButtonWithAutoWidth role='iButton' text='Save' bgcolor='#0C447D' borderColor='#0C447D' txtcolor='#FFFFFF' onPress={handleBulkAddCommodities} />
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
                            {t("Select photos")}
                        </Text>
                    </View>
                    <TouchableOpacity
                        onPress={() => setIsVisible(false)}
                        style={styles.DissmissBotton}>
                        <Dissmiss />
                    </TouchableOpacity>
                    <View style={styles.optionPosition}>
                        <TouchableOpacity style={styles.option} onPress={() => {
                            console.log(photoType);
                            // Handle the gallery selection
                            if (photoType === 'main') {
                                pickImage(setMainPhotos);
                            } else if (photoType === 'other') {
                                pickImage(setOtherPhotos);
                            } else {

                                pickImage(setWarehouselogo, 1)
                            }
                            setIsVisible(false); // Close the modal after selecting
                        }}>
                            <View style={{ marginRight: 10 }}>
                                <Gallery />
                            </View>
                            <View>
                                <Text style={[textStyles.headingH7, { color: '#1C1C1C' }]}>{t("Gallery")}</Text>
                                <Text style={[textStyles.bodyB3, { color: '#707371' }]}>{t("Choose an existing file")}</Text>
                            </View>

                        </TouchableOpacity>
                        <TouchableOpacity style={styles.option} onPress={() => {
                            // Handle the camera selection
                            if (photoType === 'main') {
                                takePhoto(setMainPhotos);
                            } else if (photoType === 'other') {
                                takePhoto(setOtherPhotos);
                            } else {
                                takePhoto(setWarehouselogo)
                            }
                            setIsVisible(false); // Close the modal after selecting
                        }}
                        >
                            <View style={{ marginRight: 10 }}>
                                <TakePhoto />
                            </View>
                            <View>
                                <Text style={[textStyles.headingH7, { color: '#1C1C1C' }]}>{t("Camera")}</Text>
                                <Text style={[textStyles.bodyB3, { color: '#707371' }]}>{t("Take a Photo")}</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            <Modal
                animationType="fade"
                transparent={true}
                visible={isDeleteVisible}
                onRequestClose={() => setIsDeleteVisible(false)}
            >
                <View style={styles.modalOverlay1} />
                <View style={styles.modalContainer1}>
                    <TouchableOpacity onPress={() => setIsDeleteVisible(false)} style={styles.DissmissBotton1}>
                        <Dissmiss />
                    </TouchableOpacity>
                    <View style={styles.optionPosition1}>
                        <View style={styles.modalTitle1}>
                            <Text style={styles.modalText1}>
                                {t("Are you sure you want to delete the photo?")}
                            </Text>
                            <View style={styles.buttonRow1}>
                                <View style={styles.buttonHalf1}>
                                    <ButtonWithAutoWidth
                                        txtcolor="#07294B"
                                        borderColor="#07294B"
                                        text="No"
                                        role="iButton"
                                        onPress={() => setIsDeleteVisible(false)}
                                    />
                                </View>
                                <View style={styles.buttonHalf1}>
                                    <ButtonWithAutoWidth
                                        role="iButton"
                                        text="Yes,delete"
                                        bgcolor="#0C447D"
                                        borderColor="#0C447D"
                                        txtcolor="#FFFFFF"
                                        onPress={() => {
                                            removeImage()
                                        }}
                                    />
                                </View>
                            </View>
                        </View>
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
        //justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row'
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
    addIconContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,
        marginBottom: 4,
        width: 56,
        height: 56,
        backgroundColor: 'gray', // Or your preferred color
        borderRadius: 4,
    },
    modalOverlay: {
        backgroundColor: '#5E5E5EB2',
        width: '100%',
        height: '100%',
    },
    modalText: {
        fontWeight: '500',
        fontSize: 16,
        lineHeight: 19.2,
        color: '#1C1C1C',
        textAlign: 'center',
    },
    modalOverlay1: {
        backgroundColor: '#5E5E5EB2',
        width: '100%',
        height: '100%',
    },
    modalContainer1: {
        width: 330,
        height: 222,
        top: 257,
        left: 16,
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        position: 'absolute',
    },
    DissmissBotton1: {
        position: 'absolute',
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
        right: 22,
        top: 24,
    },
    optionPosition1: {
        top: 70,
        marginHorizontal: '10%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalTitle1: {
        top: 36,
        position: 'absolute',
        width: 285,
        height: 38,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalText1: {
        fontWeight: '500',
        fontSize: 16,
        lineHeight: 19.2,
        color: '#1C1C1C',
        textAlign: 'center',
    },
    buttonRow1: {
        width: '100%',
        marginHorizontal: '5%',
        marginVertical: '2%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 32,
    },
    buttonHalf1: {
        flexDirection: 'row',
        width: '48%',
    },
})