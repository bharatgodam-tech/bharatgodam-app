import { Image, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useState } from 'react';
import ButtonWithAutoWidth from '../../components/ButtonWithAutoWidth';
import Dissmiss from '../../assets/Dissmiss';
import { NavigationProp, RouteProp, useNavigation } from '@react-navigation/native';
import HeaderComponent from '../../components/Header';
import Search from '../../assets/Search';
import Like from '../../assets/Like';
import Share from '../../assets/Share';
import textStyles from '../../components/textStyles';
import Location from '../../assets/Location';
import Commodity from '../../assets/Commodity';
import { Calendar } from 'react-native-calendars';
import Calender from '../../assets/Calender';
import Weight from '../../assets/Weight';
import Bag from '../../assets/Bag';
import Security from '../../assets/Security';
import BankLoan from '../../assets/BankLoan';
import Logistic from '../../assets/Logistic';
import WDRA from '../../assets/WDRA';

type RootStackParamList = {
    SearchResult: undefined;
    WarehouseDetails: {
        WarehouseName: string;
        warehouseLocation: string;
        availableCapacity: string;
        totalCapacity: string;
        price: string;
        bagSize: string;
        transportCharge: string;
    };
    Filter: undefined;  // If you have a Filter screen
};

type WarehouseDetailsRouteProp = RouteProp<RootStackParamList, 'WarehouseDetails'>;

type Props = {
    route: WarehouseDetailsRouteProp;
};

const WarehouseDetails: React.FC<Props> = ({ route }) => {
    const { WarehouseName, warehouseLocation, availableCapacity, totalCapacity, price, bagSize, transportCharge } = route.params;

    const [isVisible, setIsVisible] = useState<boolean | undefined>(false);
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();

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
                        <View ><Text style={[textStyles.headingH6_5, { color: 'black' }]}>{WarehouseName}</Text></View>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }} ><View style={{ padding: 5 }}><Location /></View><View style={{ flexDirection: 'column' }}><Text style={[textStyles.bodyB3, { width: 'auto', color: 'black' }]}>{warehouseLocation}</Text><Text style={[textStyles.bodyB4, { color: '#0038FF' }]}>View on map</Text></View></View>
                        <View style={{ flexDirection: 'row' }} ><Text style={[textStyles.bodyB3, { color: 'black' }]}>Available capacity :</Text><Text style={[textStyles.bodyBoldB3, { color: 'black' }]}> {availableCapacity}</Text></View>
                        <View style={{ flexDirection: 'row' }} ><Text style={[textStyles.bodyB3, { color: 'black' }]}>Total capacity :</Text><Text style={[textStyles.bodyBoldB3, { color: 'black' }]}> {totalCapacity}</Text></View>
                    </View>
                    <View style={styles.line} />
                    <View style={styles.customView4}>
                        <View ><Text style={[textStyles.headingH7, { color: 'black' }]}>Dates, commodity & weight</Text></View>
                        <View style={styles.DetailContainer}>
                            <View style={{ height: 40, width: 312, flexDirection: 'row' }}><TouchableOpacity style={{ borderColor: '#989E9A', borderWidth: 1, height: 40, width: 141, borderRadius: 4, alignItems: 'center', justifyContent: 'space-evenly', flexDirection: 'row' }}><Calender /><Text style={[textStyles.uiText, { color: '#0038FF', lineHeight: 19 }]}>21 Mar - 21 Apr</Text></TouchableOpacity><TouchableOpacity style={{ borderColor: '#989E9A', borderWidth: 1, height: 40, width: 90, marginLeft: 8, borderRadius: 4, alignItems: 'center', justifyContent: 'space-evenly', flexDirection: 'row' }}><Commodity /><Text style={[textStyles.uiText, { color: '#0038FF', lineHeight: 19 }]}>Wheat</Text></TouchableOpacity></View>
                            <View style={{ height: 40, width: 312, flexDirection: 'row' }}><TouchableOpacity style={{ borderColor: '#989E9A', borderWidth: 1, height: 40, width: 81, borderRadius: 4, alignItems: 'center', justifyContent: 'space-evenly', flexDirection: 'row' }}><Weight /><Text style={[textStyles.uiText, { color: '#0038FF', lineHeight: 19 }]}>10 MT</Text></TouchableOpacity><TouchableOpacity style={{ borderColor: '#989E9A', borderWidth: 1, height: 40, width: 155, marginLeft: 8, borderRadius: 4, alignItems: 'center', justifyContent: 'space-evenly', flexDirection: 'row' }}><Bag /><Text style={[textStyles.uiText, { color: '#0038FF', lineHeight: 19 }]}>{'400 (25 kg bag)'}</Text></TouchableOpacity></View>
                        </View>
                    </View>
                </View>
                <View style={styles.emptyView}><Text style={textStyles.headingH7}>Other price details</Text></View>
                <View style={styles.largeEmptyView}>
                    <View><Text style={[textStyles.headingH7, { color: 'black' }]}>Services Offered</Text></View>
                    <View style={{ height: 168, width: 312 }}>
                        <View style={{ flexDirection: 'row' }}>
                            <View style={{ justifyContent: 'space-evenly', alignItems: 'center', width: 96, height: 80 }}>
                                <View>
                                    <Security />
                                </View>
                                <View style={{ width: 79, height: 34 }}><Text style={[textStyles.bodyTable, { color: 'black' }]}>24x7 security</Text></View>
                            </View>
                            <View style={{ justifyContent: 'space-evenly', alignItems: 'center', width: 96, height: 80 }}>
                                <View>
                                    <BankLoan />
                                </View>
                                <View style={{ width: 59, height: 34 }}><Text style={[textStyles.bodyTable, { color: 'black' }]}>Bank loan</Text></View>
                            </View>
                            <View style={{ justifyContent: 'space-evenly', alignItems: 'center', width: 96, height: 80 }}>
                                <View>
                                    <Logistic />
                                </View>
                                <View style={{ width: 79, height: 34 }}><Text style={[textStyles.bodyTable, { color: 'black' }]}>Logistics</Text></View>
                            </View>
                        </View>
                        <View style={{ flexDirection: 'row' }}>
                            <View style={{ justifyContent: 'space-evenly', alignItems: 'center', width: 96, height: 80 }}>
                                <View>
                                    <WDRA />
                                </View>
                                <View style={{ width: 79, height: 34 }}><Text style={[textStyles.bodyTable, { color: 'black' }]}>WDRA registered</Text></View>
                            </View>
                        </View>
                    </View>
                    <View style={{ height: 246, width: 312, paddingHorizontal: 8, paddingVertical: 12, justifyContent: 'space-evenly' }}>
                        <Text style={[textStyles.headingH7, { color: 'black' }]}>Can Store</Text>
                        <View style={{ width: 312, height: 187, justifyContent: 'space-between' }}>
                            <View style={{ flexDirection: 'row' }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', width: 92, height: 40 }}>
                                    <View style={{ width: 24, height: 24 }}>
                                        <Image style={{ width: 24, height: 24 }} source={{ uri: 'https://s3-alpha-sig.figma.com/img/c2bf/bb0c/3f1392f8c025981818800f30422215ed?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=F03vHALr51PbGY3gjYLq-MG-bXbQy-TxB7A4Hj9zWRPvjZHbnZ1Clp4JvKSzO2b05Fk8KoL83dtq8V1NmjIM7yVl1k2ja0Li9BOECHPUs0leVeuIUJXOEPjA-8fgl83N-YJIkzgII-qUB6SZ-AEDlGyvF9WORguDC8geN1pzYJgLFrNhlNJZv~GVxRiiVekLoEf-MCmWJwp8rsmdpXReDAGpNzkZrRzt1x5bcTGedjr9-gNWonYi2xmpmlQFudP1FJIunv3glBBnS7zdMIU8SNYa4otw7kpbqbbO7Uu-MjkgUU2FNqf4HfqD6s6lmmKcsGis0cZmGbVXt3HUiWSXng__' }}></Image>
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Wheat</Text>
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: 'center', width: 112, height: 40 }}>
                                    <View style={{ width: 24, height: 24 }}>
                                        <Image style={{ width: 24, height: 24 }} source={{ uri: 'https://s3-alpha-sig.figma.com/img/c2bf/bb0c/3f1392f8c025981818800f30422215ed?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=F03vHALr51PbGY3gjYLq-MG-bXbQy-TxB7A4Hj9zWRPvjZHbnZ1Clp4JvKSzO2b05Fk8KoL83dtq8V1NmjIM7yVl1k2ja0Li9BOECHPUs0leVeuIUJXOEPjA-8fgl83N-YJIkzgII-qUB6SZ-AEDlGyvF9WORguDC8geN1pzYJgLFrNhlNJZv~GVxRiiVekLoEf-MCmWJwp8rsmdpXReDAGpNzkZrRzt1x5bcTGedjr9-gNWonYi2xmpmlQFudP1FJIunv3glBBnS7zdMIU8SNYa4otw7kpbqbbO7Uu-MjkgUU2FNqf4HfqD6s6lmmKcsGis0cZmGbVXt3HUiWSXng__' }}></Image>
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Wheat</Text>
                                </View>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', width: 92, height: 40 }}>
                                    <View style={{ width: 24, height: 24 }}>
                                        <Image style={{ width: 24, height: 24 }} source={{ uri: 'https://s3-alpha-sig.figma.com/img/c2bf/bb0c/3f1392f8c025981818800f30422215ed?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=F03vHALr51PbGY3gjYLq-MG-bXbQy-TxB7A4Hj9zWRPvjZHbnZ1Clp4JvKSzO2b05Fk8KoL83dtq8V1NmjIM7yVl1k2ja0Li9BOECHPUs0leVeuIUJXOEPjA-8fgl83N-YJIkzgII-qUB6SZ-AEDlGyvF9WORguDC8geN1pzYJgLFrNhlNJZv~GVxRiiVekLoEf-MCmWJwp8rsmdpXReDAGpNzkZrRzt1x5bcTGedjr9-gNWonYi2xmpmlQFudP1FJIunv3glBBnS7zdMIU8SNYa4otw7kpbqbbO7Uu-MjkgUU2FNqf4HfqD6s6lmmKcsGis0cZmGbVXt3HUiWSXng__' }}></Image>
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Wheat</Text>
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: 'center', width: 112, height: 40 }}>
                                    <View style={{ width: 24, height: 24 }}>
                                        <Image style={{ width: 24, height: 24 }} source={{ uri: 'https://s3-alpha-sig.figma.com/img/c2bf/bb0c/3f1392f8c025981818800f30422215ed?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=F03vHALr51PbGY3gjYLq-MG-bXbQy-TxB7A4Hj9zWRPvjZHbnZ1Clp4JvKSzO2b05Fk8KoL83dtq8V1NmjIM7yVl1k2ja0Li9BOECHPUs0leVeuIUJXOEPjA-8fgl83N-YJIkzgII-qUB6SZ-AEDlGyvF9WORguDC8geN1pzYJgLFrNhlNJZv~GVxRiiVekLoEf-MCmWJwp8rsmdpXReDAGpNzkZrRzt1x5bcTGedjr9-gNWonYi2xmpmlQFudP1FJIunv3glBBnS7zdMIU8SNYa4otw7kpbqbbO7Uu-MjkgUU2FNqf4HfqD6s6lmmKcsGis0cZmGbVXt3HUiWSXng__' }}></Image>
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Wheat</Text>
                                </View>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', width: 92, height: 40 }}>
                                    <View style={{ width: 24, height: 24 }}>
                                        <Image style={{ width: 24, height: 24 }} source={{ uri: 'https://s3-alpha-sig.figma.com/img/c2bf/bb0c/3f1392f8c025981818800f30422215ed?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=F03vHALr51PbGY3gjYLq-MG-bXbQy-TxB7A4Hj9zWRPvjZHbnZ1Clp4JvKSzO2b05Fk8KoL83dtq8V1NmjIM7yVl1k2ja0Li9BOECHPUs0leVeuIUJXOEPjA-8fgl83N-YJIkzgII-qUB6SZ-AEDlGyvF9WORguDC8geN1pzYJgLFrNhlNJZv~GVxRiiVekLoEf-MCmWJwp8rsmdpXReDAGpNzkZrRzt1x5bcTGedjr9-gNWonYi2xmpmlQFudP1FJIunv3glBBnS7zdMIU8SNYa4otw7kpbqbbO7Uu-MjkgUU2FNqf4HfqD6s6lmmKcsGis0cZmGbVXt3HUiWSXng__' }}></Image>
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Wheat</Text>
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: 'center', width: 112, height: 40 }}>
                                    <View style={{ width: 24, height: 24 }}>
                                        <Image style={{ width: 24, height: 24 }} source={{ uri: 'https://s3-alpha-sig.figma.com/img/c2bf/bb0c/3f1392f8c025981818800f30422215ed?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=F03vHALr51PbGY3gjYLq-MG-bXbQy-TxB7A4Hj9zWRPvjZHbnZ1Clp4JvKSzO2b05Fk8KoL83dtq8V1NmjIM7yVl1k2ja0Li9BOECHPUs0leVeuIUJXOEPjA-8fgl83N-YJIkzgII-qUB6SZ-AEDlGyvF9WORguDC8geN1pzYJgLFrNhlNJZv~GVxRiiVekLoEf-MCmWJwp8rsmdpXReDAGpNzkZrRzt1x5bcTGedjr9-gNWonYi2xmpmlQFudP1FJIunv3glBBnS7zdMIU8SNYa4otw7kpbqbbO7Uu-MjkgUU2FNqf4HfqD6s6lmmKcsGis0cZmGbVXt3HUiWSXng__' }}></Image>
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Wheat</Text>
                                </View>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', width: 92, height: 40 }}>
                                    <View style={{ width: 24, height: 24 }}>
                                        <Image style={{ width: 24, height: 24 }} source={{ uri: 'https://s3-alpha-sig.figma.com/img/c2bf/bb0c/3f1392f8c025981818800f30422215ed?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=F03vHALr51PbGY3gjYLq-MG-bXbQy-TxB7A4Hj9zWRPvjZHbnZ1Clp4JvKSzO2b05Fk8KoL83dtq8V1NmjIM7yVl1k2ja0Li9BOECHPUs0leVeuIUJXOEPjA-8fgl83N-YJIkzgII-qUB6SZ-AEDlGyvF9WORguDC8geN1pzYJgLFrNhlNJZv~GVxRiiVekLoEf-MCmWJwp8rsmdpXReDAGpNzkZrRzt1x5bcTGedjr9-gNWonYi2xmpmlQFudP1FJIunv3glBBnS7zdMIU8SNYa4otw7kpbqbbO7Uu-MjkgUU2FNqf4HfqD6s6lmmKcsGis0cZmGbVXt3HUiWSXng__' }}></Image>
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Wheat</Text>
                                </View>
                                <View style={{ flexDirection: 'row', alignItems: 'center', width: 112, height: 40 }}>
                                    <View style={{ width: 24, height: 24 }}>
                                        <Image style={{ width: 24, height: 24 }} source={{ uri: 'https://s3-alpha-sig.figma.com/img/c2bf/bb0c/3f1392f8c025981818800f30422215ed?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=F03vHALr51PbGY3gjYLq-MG-bXbQy-TxB7A4Hj9zWRPvjZHbnZ1Clp4JvKSzO2b05Fk8KoL83dtq8V1NmjIM7yVl1k2ja0Li9BOECHPUs0leVeuIUJXOEPjA-8fgl83N-YJIkzgII-qUB6SZ-AEDlGyvF9WORguDC8geN1pzYJgLFrNhlNJZv~GVxRiiVekLoEf-MCmWJwp8rsmdpXReDAGpNzkZrRzt1x5bcTGedjr9-gNWonYi2xmpmlQFudP1FJIunv3glBBnS7zdMIU8SNYa4otw7kpbqbbO7Uu-MjkgUU2FNqf4HfqD6s6lmmKcsGis0cZmGbVXt3HUiWSXng__' }}></Image>
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Wheat</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                    <View style={{ height: 168, width: 312, justifyContent: 'space-evenly' }}>

                    </View>
                </View>
                <View style={styles.bottomEmptyView}></View>
            </ScrollView>
            <View style={styles.paymentDetails}>
                <Text>₹ 3660 for 30 days, 10 MT / 400 (25 kg bag)</Text>
                <Text>+₹ 100 for 20 km transport charge</Text>
                <Text>To pay : ₹ 3760</Text>
                <View style={styles.bookButtonContainer}>
                    <ButtonWithAutoWidth
                        role="iButton"
                        text="Book now"
                        bgcolor="#0C447D"
                        borderColor="#0C447D"
                        txtcolor="#FFFFFF"
                        onPress={() => setIsVisible(true)}
                    ></ButtonWithAutoWidth>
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
        backgroundColor: 'white'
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
        backgroundColor: '#CEDAE5',
    },
    bookButtonContainer: {
        position: 'relative',
        left: '50%',
        width: '46%',
        marginBottom: '3%',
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
