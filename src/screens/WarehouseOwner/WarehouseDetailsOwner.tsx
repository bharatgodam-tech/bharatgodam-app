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
    }, [warehouse?._id])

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
        <View style={styles.container}>
            <HeaderComponent
                title={''}
                component={() => (
                    <View style={styles.headerIcons}>
                        <TouchableOpacity style={styles.iconButton}>
                            <Search props={undefined} color={'#212121'} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.iconButton}>
                            <Like />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.iconButton}>
                            <Share />
                        </TouchableOpacity>
                    </View>
                )}
            />
            <ScrollView style={styles.scrollView}>
                <View style={styles.banner}></View>
                <View style={styles.customView1}>
                    <View style={styles.customView3}>
                        <View ><Text style={[textStyles.headingH6_5, { color: 'black' }]}>{warehouse.warehouse_name}</Text></View>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }} ><View style={{ padding: 5 }}><Location /></View><View style={{ flexDirection: 'column' }}><Text style={[textStyles.bodyB3, { width: 'auto', color: 'black' }]}>{warehouse.locality_area}</Text><Text style={[textStyles.bodyB4, { color: '#0038FF' }]}>View on map</Text></View></View>
                        <View style={{ flexDirection: 'row' }} ><Text style={[textStyles.bodyB3, { color: 'black' }]}>Available capacity :</Text><Text style={[textStyles.bodyBoldB3, { color: 'black' }]}> {warehouse.remainingCapacity}</Text></View>
                        <View style={{ flexDirection: 'row' }} ><Text style={[textStyles.bodyB3, { color: 'black' }]}>Total capacity :</Text><Text style={[textStyles.bodyBoldB3, { color: 'black' }]}> {warehouse.total_capacity}</Text></View>
                    </View>
                    <View style={styles.line} />
                    <View style={styles.customView4}>
                        <View ><Text style={[textStyles.headingH7, { color: 'black' }]}>Dates, commodity & weight</Text></View>
                        <View style={styles.DetailContainer}>
                            <View style={{ height: 40, width: 312, flexDirection: 'row' }}><TouchableOpacity style={{ borderColor: '#989E9A', borderWidth: 1, height: 40, width: 141, borderRadius: 4, alignItems: 'center', justifyContent: 'space-evenly', flexDirection: 'row' }}><Calender /><Text style={[textStyles.uiText, { color: '#0038FF', lineHeight: 19 }]}>{formatDate(Bookingdata?.startDate?.dateString || "")} - {formatDate(Bookingdata?.endDate?.dateString || "")}</Text></TouchableOpacity><TouchableOpacity style={{ borderColor: '#989E9A', borderWidth: 1, height: 40, width: 90, marginLeft: 8, borderRadius: 4, alignItems: 'center', justifyContent: 'space-evenly', flexDirection: 'row' }}><Commodity /><Text style={[textStyles.uiText, { color: '#0038FF', lineHeight: 19 }]}>{Bookingdata?.SelectedCommodity}</Text></TouchableOpacity></View>
                            <View style={{ height: 40, width: 312, flexDirection: 'row' }}><TouchableOpacity style={{ borderColor: '#989E9A', borderWidth: 1, height: 40, width: 81, borderRadius: 4, alignItems: 'center', justifyContent: 'space-evenly', flexDirection: 'row' }}><Weight /><Text style={[textStyles.uiText, { color: '#0038FF', lineHeight: 19 }]}>{Bookingdata?.weight} {Bookingdata?.SelectedUnit}</Text></TouchableOpacity><TouchableOpacity style={{ borderColor: '#989E9A', borderWidth: 1, height: 40, width: 155, marginLeft: 8, borderRadius: 4, alignItems: 'center', justifyContent: 'space-evenly', flexDirection: 'row' }}><Bag /><Text style={[textStyles.uiText, { color: '#0038FF', lineHeight: 19 }]}>{`${Bookingdata?.numberOfBags} (${Bookingdata?.SelectedBagsize})`}</Text></TouchableOpacity></View>
                        </View>
                    </View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 24 }}>
                        <Text style={[textStyles.headingH7, { color: 'black' }]}>{'Warehouse manager'}</Text>
                        <Text style={[textStyles.bodyB2, { color: 'black' }]}>{Manager?.name || ''}</Text>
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
                    <View style={{ gap: 16, marginTop: 24 }}>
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
                    </View>
                    <View style={{ height: 246, width: 312, paddingHorizontal: 8, justifyContent: 'space-evenly' }}>
                        <View style={{ height: 19 }}>
                            <Text style={[textStyles.headingH7, { color: 'black' }]}>Can Store</Text>
                        </View>
                        <View style={{ width: 312, height: 187, justifyContent: 'space-between' }}>
                            <View style={{ flexDirection: 'row' }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', width: 92, height: 40, justifyContent: 'space-evenly' }}>
                                    <View style={{ width: 24, height: 24 }}>
                                        <Image style={{ width: 24, height: 24 }} source={{ uri: 'https://s3-alpha-sig.figma.com/img/c2bf/bb0c/3f1392f8c025981818800f30422215ed?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=F03vHALr51PbGY3gjYLq-MG-bXbQy-TxB7A4Hj9zWRPvjZHbnZ1Clp4JvKSzO2b05Fk8KoL83dtq8V1NmjIM7yVl1k2ja0Li9BOECHPUs0leVeuIUJXOEPjA-8fgl83N-YJIkzgII-qUB6SZ-AEDlGyvF9WORguDC8geN1pzYJgLFrNhlNJZv~GVxRiiVekLoEf-MCmWJwp8rsmdpXReDAGpNzkZrRzt1x5bcTGedjr9-gNWonYi2xmpmlQFudP1FJIunv3glBBnS7zdMIU8SNYa4otw7kpbqbbO7Uu-MjkgUU2FNqf4HfqD6s6lmmKcsGis0cZmGbVXt3HUiWSXng__' }}></Image>
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Wheat</Text>
                                </View>
                                <View style={{ marginLeft: 16, flexDirection: 'row', alignItems: 'center', width: 112, height: 40, justifyContent: 'space-evenly' }}>
                                    <View style={{ width: 24, height: 24 }}>
                                        <Image style={{ width: 24, height: 24 }} source={{ uri: 'https://s3-alpha-sig.figma.com/img/93b8/5568/b3ef1756af8939cf0437b844e0c8973e?Expires=1717372800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=g5NDM~uAnmYbKy9MnbUr-V7JTusi4U9sD~J5gKzuHEprE4bHXP6ItEJ-pTkq8h8NPya2Y8AHvq32ZBOTr93SJrHRtDtDvPFgIwFze89DyQSLgy3f3Y7RCQwSRjQQcBiCUXgEGF25LH7mIiWVHiW4Z~-YjUW7rtEbKAXxMbxmUf4jKmcSv5f~89HLrOIENu57WIuaDRYeXiw26mLAp4AcIofETRQ8~CrFryOQ6~VFRgwjAdRY1ckWGLNK43GTBE4NiCktI55Fcy7SJ3evD0ApHy8lvf6erzWtwlXkH08piv4Tc-Xc-zessauOhrQMwfoPNF6S2KRyxd2btCIJKwB-Lg__' }}></Image>
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Soyabean</Text>
                                </View>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', width: 95, height: 40, justifyContent: 'space-evenly' }}>
                                    <View style={{ width: 24, height: 24 }}>
                                        <Image style={{ width: 24, height: 24 }} source={{ uri: 'https://s3-alpha-sig.figma.com/img/5823/6862/8e1c51bfde46ae5475639f01001e6c57?Expires=1717372800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=GWLKzZIqbwFTdQCu1Ww1BSfzzHoOON1nwMGEFISPQ4NDB6t1ela28E8fikJaneh~02LpoQmxtoGfHE0KyMmjNnn6wnezqdtZLKWVzeu4sBV8OgL1zKenXFrM2PCB3~kjzJ~VhtxTod38-HhyzlQ9sdBp8b-5qiUz-uefmCWQkv6mSemJ-qSTNy4L3Z-5YdOgQNOCTLaogw2iIWByPgYnps46ETkZdYEUqSs-~pj8k9rc7brVIWkgLzD16dhmFa-kfLry-cdFjndCpvsop2C0EHVuOZpe4vdkbYaEl3IzMGEdNAhKtSrrnD2fOQJVRNFUS~h~XN~zD-wJd002v5H0ag__' }}></Image>
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Ajwain</Text>
                                </View>
                                <View style={{ flexDirection: 'row', marginLeft: 16, alignItems: 'center', width: 87, height: 40, justifyContent: 'space-evenly' }}>
                                    <View style={{ width: 24, height: 24 }}>
                                        <Image style={{ width: 24, height: 24 }} source={{ uri: 'https://s3-alpha-sig.figma.com/img/3501/eb80/2e5c9c2211d75b43882190471db62eb2?Expires=1717372800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=PPe-l-3Icfm5qFvNmsz1dC-HBwwrOj7jNhx0UUsUt-TViyVxtcsigS6NqbQvSAEHl2r8cezYEZa85Bxk5XgVbm-XU29Pin2NUtfW01ctthCXC61XQcGXmUV6d81KIxFipZxCql96IwawgN7BuNlGtnhXDyTcIQtwHcusNDedxYW2gYIvXQr5FfgQpfge69KennfhJwGX6ri2vlQpM8wxB~vOCRG11b2y1kssGjg~wX-0bxaESMYV2Gzge0WVPNCIYpC0s7DBv-E-6OYKe52ePczeUyLMll8HpLdwhLfGtG4ejgj~paiedT9SBO5BT2cNVGejw7oe1jo6B11NtOKDxw__' }}></Image>
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Jawar</Text>
                                </View>
                                <View style={{ flexDirection: 'row', marginLeft: 16, alignItems: 'center', width: 89, height: 40, justifyContent: 'space-evenly' }}>
                                    <View style={{ width: 24, height: 24 }}>
                                        <Image style={{ width: 24, height: 24 }} source={{ uri: 'https://s3-alpha-sig.figma.com/img/0cce/8e27/a3e86a83b5ede192264adb1e4d1a82cf?Expires=1717372800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=FI7zt7dEZ22y7tE0fgfmKh~E9U8fKS06wo0FcehFmlPYFbUk4~Q4rOL6rFRMZx49tuBptvJ9wA2~p9PxXy0o11CJdj3d7LFK7THUYewJdpcR39JIUvUkzlWM7xEF7IN1gkEhDpVmCEABMCRck1rGCqZYtsnJGiqRwQCErNEW0Sjsxs36tb6eQ0WW9gU6s3W64LPuJv-quYNu8qAhqAi6kolLTt7wgWuRyAexdJA~laTHRILU14qA3ArCl9nDr2R-qNrwlxbRXqWCmzPZLCp3z-CbfNkdzi14l9GUip6YZzZ2UFYRZ~HsmFLOU4KzTAF0AplYUDR3V9YRq9vOvJMl-w__' }}></Image>
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Paddy</Text>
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
                                <View style={{ marginLeft: 16, flexDirection: 'row', alignItems: 'center', width: 87, height: 43, justifyContent: 'space-evenly' }}>
                                    <Text style={[textStyles.headingH7, { color: '#0C447D' }]}>+15 more</Text>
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
                                <View style={{ flexDirection: 'row', marginLeft: 16, alignItems: 'center', padding: 8, gap: 8, justifyContent: 'space-evenly' }}>
                                    <View style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'center' }}>
                                        <Tick />
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Monitoring</Text>
                                </View>
                                <View style={{ paddingHorizontal: 8, paddingVertical: 25, gap: 16, width: 124, alignItems: 'center', justifyContent: 'center' }}>
                                    <TextInput inputMode='numeric' maxLength={4} style={[textStyles.bodyB3, { borderWidth: 2, width: 56, height: 32, borderRadius: 4, borderColor: '#86A2BE', textAlign: 'center' }]} onChangeText={(text) => {
                                        setSelectedPriceperDay(parseInt(text))
                                    }}></TextInput>
                                </View>
                            </View>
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
                        </ScrollView>
                    </View>
                </View>
            </ScrollView>
            <View style={styles.paymentDetails}>
                <View style={styles.bookInfoContainer}>
                    <View style={{ flexDirection: 'row' }}>
                        <Text style={[textStyles.headingH7, { color: 'black' }]}>{totalCost}</Text><Text style={[textStyles.bodyB3, { color: '#1C1C1C' }]}> for{totalDays} days, {Bookingdata?.weight} {Bookingdata?.SelectedUnit} / {Bookingdata?.numberOfBags} ({Bookingdata?.SelectedBagsize})</Text>
                    </View>
                    <Text style={textStyles.bodyB4}>+₹ 100 for 20 km transport charge</Text>
                    <Text style={[textStyles.headingH6_5, { color: 'black' }]}>To pay : ₹ {totalCost+100}</Text>
                </View>
                <View style={styles.bookButtonContainer}>
                    <ButtonWithAutoWidth
                        role="iButton"
                        text="Book now"
                        bgcolor="#0C447D"
                        borderColor="#0C447D"
                        txtcolor="#FFFFFF"
                        onPress={() => {
                            // if kyc is false we will add kyc
                            // setIsVisible(true)
                            if (kycStatus == true) {
                                navigation.navigate('BookWarehouse', {
                                    warehouse : warehouse,
                                    Bookingdata:Bookingdata,
                                    TotalCost:totalCost,
                                    Totaldays:totalDays
                                })
                            } else {
                                setIsVisible(true)
                            }
                        }}
                    />
                </View>
            </View>
            <Modal
                animationType="fade"
                transparent={true}
                visible={isVisible}
                onRequestClose={() => setIsVisible(false)}
            >
                <View style={styles.modalOverlay} />
                <View style={styles.modalContainer}>
                    <TouchableOpacity onPress={() => setIsVisible(false)} style={styles.DissmissBotton}>
                        <Dissmiss />
                    </TouchableOpacity>
                    <View style={styles.optionPosition}>
                        <View style={styles.modalTitle}>
                            <Text style={styles.modalText}>
                                Complete your Know Your Customer (KYC) to book your warehouse
                            </Text>
                            <View style={styles.buttonRow}>
                                <View style={styles.buttonHalf}>
                                    <ButtonWithAutoWidth
                                        txtcolor="#07294B"
                                        borderColor="#07294B"
                                        text="Back"
                                        role="iButton"
                                        onPress={() => setIsVisible(false)}
                                    />
                                </View>
                                <View style={styles.buttonHalf}>
                                    <ButtonWithAutoWidth
                                        role="iButton"
                                        text="Verify KYC"
                                        bgcolor="#0C447D"
                                        borderColor="#0C447D"
                                        txtcolor="#FFFFFF"
                                        onPress={() => {
                                            navigation.navigate('KycFarmer', {});
                                            setIsVisible(false);
                                        }}
                                    />
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

export default WarehouseDetails;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: 'green',
    },
    headerIcons: {
        flexDirection: 'row',
        position: 'absolute',
        right: 0,
    },
    iconButton: {
        marginRight: 16,
    },
    scrollView: {
        width: '91%',
        height: 'auto',
        marginHorizontal: 16,
        marginTop: -8,
        // backgroundColor: 'red',
    },
    banner: {
        width: 328,
        height: 152,
        borderRadius: 8,
        backgroundColor: 'blue'
    },
    customView1: {
        width: 328,
        height: 324,
        paddingVertical: 12,
        paddingHorizontal: 8,
        marginVertical: 16,
        borderRadius: 8,
        justifyContent: 'space-between',
        backgroundColor: '#F7F7F7',
    },
    customView3: {
        width: 312,
        height: 145,
        justifyContent: 'space-between',
        // backgroundColor: 'pink',
    },
    customView5: {
        width: 'auto',
        height: 'auto',
    },
    customView6: {
        width: 312,
        height: 'auto',
        paddingHorizontal: 8,
        justifyContent: 'space-between',
    },
    customView7: {
        width: 'auto',
        height: 'auto',
        marginVertical: 8,
    },
    ViewinC6: {
        width: 'auto',
        height: 'auto',
        marginVertical: 3,
    },
    line: {
        width: 312,
        height: 0,
        marginVertical: 0,
        borderTopWidth: 1,
        borderColor: '#E0E1E1'
    },
    customView4: {
        width: 312,
        height: 123,
        justifyContent: 'space-between',
        // backgroundColor: 'pink',
    },
    DetailContainer: {
        width: 312,
        height: 88,
        justifyContent: 'space-between'
    },
    emptyView: {
        width: 328,
        height: 64,
        marginBottom: 16,
        paddingTop: 12,
        paddingRight: 8,
        paddingBottom: 12,
        paddingLeft: 8,
        borderRadius: 8,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: '#F7F7F7',
    },
    largeEmptyView: {
        width: 328,
        height: 749,  // Since "Hug" implies height based on content
        paddingTop: 12,
        paddingRight: 8,
        paddingBottom: 12,
        paddingLeft: 8,
        gap: 16,
        borderRadius: 8,
        backgroundColor: '#F7F7F7',
    },
    bottomEmptyView: {
        width: 328,
        height: 261,
        gap: 0,
        marginVertical: 16,
        borderRadius: 8,
        backgroundColor: '#F7F7F7',
    },
    paymentDetails: {
        padding: 16,
        backgroundColor: '#CEDAE5',
    },
    bookInfoContainer: {
        gap: 8,
        width: 283
    },
    bookButtonContainer: {
        position: 'relative',
        left: '50%',
        width: '46%',
    },
    modalOverlay: {
        backgroundColor: '#5E5E5EB2',
        width: '100%',
        height: '100%',
    },
    modalContainer: {
        width: 330,
        height: 222,
        top: 257,
        left: 16,
        borderRadius: 8,
        backgroundColor: '#FFFFFF',
        position: 'absolute',
    },
    DissmissBotton: {
        position: 'absolute',
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
        right: 22,
        top: 24,
    },
    optionPosition: {
        top: 70,
        marginHorizontal: '10%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalTitle: {
        top: 36,
        position: 'absolute',
        width: 285,
        height: 38,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalText: {
        fontWeight: '500',
        fontSize: 16,
        lineHeight: 19.2,
        color: '#1C1C1C',
        textAlign: 'center',
    },
    buttonRow: {
        width: '100%',
        marginHorizontal: '5%',
        marginVertical: '2%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 32,
    },
    buttonHalf: {
        flexDirection: 'row',
        width: '48%',
    },
});