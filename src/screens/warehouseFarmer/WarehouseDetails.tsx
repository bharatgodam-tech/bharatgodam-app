import { Image, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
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
//import { Calendar } from 'react-native-calendars';
import Calender from '../../assets/Calender';
import Weight from '../../assets/Weight';
import Bag from '../../assets/Bag';
import Security from '../../assets/Security';
import BankLoan from '../../assets/BankLoan';
import Logistic from '../../assets/Logistic';
import WDRA from '../../assets/WDRA';
import Tick from '../../assets/Tick';
// import { RootStackParamList } from '../../../App'
import { RootStackParamList } from '../../types/navigationTypes';
import { formatDate } from '../../utils/date';
import { Warehouse } from '../../types/entities';
import { authApi } from '../../service/api';
import { NavigationData } from './SearchWarehouse';

type WarehouseDetailsRouteProp = RouteProp<RootStackParamList, 'WarehouseDetails'>;

type Props = {
    route: WarehouseDetailsRouteProp;
};

function calculateCostPerBagPerDay(warehouse: Warehouse , bookingdata: NavigationData): number | null {
    const selectedCommodity = warehouse.Commodity.find(commodity => commodity.name === bookingdata.SelectedCommodity);
    if (!selectedCommodity) {
      console.error('Commodity not found in the warehouse');
      return null;
    }
  
    const bagWeight = parseFloat(bookingdata.SelectedBagsize.split(' ')[0]);
    const pricePerDay = selectedCommodity.price_perday.find(price => parseFloat(price.weight) === bagWeight);
    if (!pricePerDay) {
      console.error('Price per day not found for the selected bag size');
      return null;
    }
  
    return pricePerDay.price;
  }

// function calculateTotalCost(
//     warehouse: Warehouse,
//     commodityName: string,
//     numberOfBags: number,
//     bagSize: number,
//     totalDays: number
//   ): number {
//     // Find the commodity in the warehouse
//     const commodity = warehouse.Commodity.find(c => c.name === commodityName);
  
//     if (!commodity) {
//       throw new Error(`Commodity ${commodityName} not found in the warehouse.`);
//     }
  
//     // Calculate the total weight
//     const totalWeight = numberOfBags * bagSize;
  
//     // Sort price_perday by weight in descending order
//     const sortedPricePerDay = commodity.price_perday.sort((a, b) => parseInt(b.weight) - parseInt(a.weight));
  
//     let remainingWeight = totalWeight;
//     let totalCost = 0;
  
//     // Calculate the total cost
//     for (const pricePerDay of sortedPricePerDay) {
//       const weight = parseInt(pricePerDay.weight);
  
//       if (remainingWeight >= weight) {
//         const count = Math.floor(remainingWeight / weight);
//         totalCost += count * pricePerDay.price * weight * totalDays;
//         remainingWeight -= count * weight;
//       }
//     }
  
//     // Check if there is any remaining weight that could not be matched
//     if (remainingWeight > 0) {
//       throw new Error(`Remaining weight ${remainingWeight}kg could not be matched with available price tiers.`);
//     }
  
//     return totalCost;
//   }
  

  function calculateDaysBetweenDates(startDate: string|undefined, endDate: string|undefined): number {
    // Parse the start and end dates into Date objects
    const start = new Date(startDate||"");
    const end = new Date(endDate||"");
  
    // Calculate the difference in time (milliseconds)
    const differenceInTime = end.getTime() - start.getTime();
  
    // Convert the time difference from milliseconds to days
    const differenceInDays = differenceInTime / (1000 * 3600 * 24);
  
    // Return the absolute value of the difference in days to avoid negative results
    return Math.abs(differenceInDays);
  }

const WarehouseDetails = ({ route }: Props) => {
    const {warehouse,Bookingdata } = route.params;
    console.log(Bookingdata);

   const  totalDays = calculateDaysBetweenDates(Bookingdata?.startDate?.dateString,Bookingdata?.endDate?.dateString);
    const totalCost = calculateCostPerBagPerDay(warehouse,Bookingdata)*totalDays*Bookingdata?.numberOfBags;



    

    //const token = useSelector((state)=>state.user.token);
    const [isVisible, setIsVisible] = useState<boolean | undefined>(false);
    const navigation = useNavigation<NavigationProp<Record<string, object>>>();
    const [kycStatus, setKycStatus] = useState<boolean>(false);

    useEffect(() => {
        const fetchKycStatus = async () => {
            try {
                const response = await authApi.getUserProfile();
                setKycStatus(response.isKycDone);
            } catch (e) {
                // handle error
                console.error(e);
            }
        };
        fetchKycStatus()
        // setKycStatus(true);
    }, []);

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
                </View>
                <View style={styles.emptyView}><Text style={textStyles.headingH7}>Other price details</Text></View>
                <View style={styles.largeEmptyView}>
                    <View style={{ height: 19 }}>
                        <Text style={[textStyles.headingH7, { color: 'black' }]}>Services Offered</Text>
                    </View>
                    <View style={{ height: 168, width: 312, justifyContent: 'space-between' }}>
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
                            <View style={{ flexDirection: 'row' }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', width: 89, height: 40, justifyContent: 'space-evenly' }}>
                                    <View style={{ width: 24, height: 24 }}>
                                        <Image style={{ width: 24, height: 24 }} source={{ uri: 'https://s3-alpha-sig.figma.com/img/0cce/8e27/a3e86a83b5ede192264adb1e4d1a82cf?Expires=1717372800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=FI7zt7dEZ22y7tE0fgfmKh~E9U8fKS06wo0FcehFmlPYFbUk4~Q4rOL6rFRMZx49tuBptvJ9wA2~p9PxXy0o11CJdj3d7LFK7THUYewJdpcR39JIUvUkzlWM7xEF7IN1gkEhDpVmCEABMCRck1rGCqZYtsnJGiqRwQCErNEW0Sjsxs36tb6eQ0WW9gU6s3W64LPuJv-quYNu8qAhqAi6kolLTt7wgWuRyAexdJA~laTHRILU14qA3ArCl9nDr2R-qNrwlxbRXqWCmzPZLCp3z-CbfNkdzi14l9GUip6YZzZ2UFYRZ~HsmFLOU4KzTAF0AplYUDR3V9YRq9vOvJMl-w__' }}></Image>
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Paddy</Text>
                                </View>
                                <View style={{ marginLeft: 16, flexDirection: 'row', alignItems: 'center', width: 112, height: 40, justifyContent: 'space-evenly' }}>
                                    <View style={{ width: 24, height: 24 }}>
                                        <Image style={{ width: 24, height: 24 }} source={{ uri: 'https://s3-alpha-sig.figma.com/img/93b8/5568/b3ef1756af8939cf0437b844e0c8973e?Expires=1717372800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=g5NDM~uAnmYbKy9MnbUr-V7JTusi4U9sD~J5gKzuHEprE4bHXP6ItEJ-pTkq8h8NPya2Y8AHvq32ZBOTr93SJrHRtDtDvPFgIwFze89DyQSLgy3f3Y7RCQwSRjQQcBiCUXgEGF25LH7mIiWVHiW4Z~-YjUW7rtEbKAXxMbxmUf4jKmcSv5f~89HLrOIENu57WIuaDRYeXiw26mLAp4AcIofETRQ8~CrFryOQ6~VFRgwjAdRY1ckWGLNK43GTBE4NiCktI55Fcy7SJ3evD0ApHy8lvf6erzWtwlXkH08piv4Tc-Xc-zessauOhrQMwfoPNF6S2KRyxd2btCIJKwB-Lg__' }}></Image>
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Soyabean</Text>
                                </View>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', width: 92, height: 40, justifyContent: 'space-evenly' }}>
                                    <View style={{ width: 24, height: 24 }}>
                                        <Image style={{ width: 24, height: 24 }} source={{ uri: 'https://s3-alpha-sig.figma.com/img/c2bf/bb0c/3f1392f8c025981818800f30422215ed?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=F03vHALr51PbGY3gjYLq-MG-bXbQy-TxB7A4Hj9zWRPvjZHbnZ1Clp4JvKSzO2b05Fk8KoL83dtq8V1NmjIM7yVl1k2ja0Li9BOECHPUs0leVeuIUJXOEPjA-8fgl83N-YJIkzgII-qUB6SZ-AEDlGyvF9WORguDC8geN1pzYJgLFrNhlNJZv~GVxRiiVekLoEf-MCmWJwp8rsmdpXReDAGpNzkZrRzt1x5bcTGedjr9-gNWonYi2xmpmlQFudP1FJIunv3glBBnS7zdMIU8SNYa4otw7kpbqbbO7Uu-MjkgUU2FNqf4HfqD6s6lmmKcsGis0cZmGbVXt3HUiWSXng__' }}></Image>
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Wheat</Text>
                                </View>
                                <View style={{ marginLeft: 16, flexDirection: 'row', alignItems: 'center', width: 87, height: 43, justifyContent: 'space-evenly' }}>
                                    <Text style={[textStyles.headingH7, { color: '#0C447D' }]}>+15 more</Text>
                                </View>
                            </View>


                        </View>
                    </View>
                    <View style={{ height: 244, width: 312, paddingHorizontal: 8, justifyContent: 'space-evenly' }}>
                        <View style={{ height: 19 }}>
                            <Text style={[textStyles.headingH7, { color: 'black' }]}>Can Store</Text>
                        </View>
                        <View style={{ width: 312, height: 185, justifyContent: 'space-between' }}>
                            <View style={{ flexDirection: 'row' }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', padding: 8, gap: 8, justifyContent: 'space-evenly' }}>
                                    <View style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'center' }}>
                                        <Tick />
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Warehouse management</Text>
                                </View>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', padding: 8, gap: 8, justifyContent: 'space-evenly' }}>
                                    <View style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'center' }}>
                                        <Tick />
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Fumigation</Text>
                                </View>
                                <View style={{ flexDirection: 'row', marginLeft: 16, alignItems: 'center', padding: 8, gap: 8, justifyContent: 'space-evenly' }}>
                                    <View style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'center' }}>
                                        <Tick />
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Logistics</Text>
                                </View>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', padding: 8, gap: 8, justifyContent: 'space-evenly' }}>
                                    <View style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'center' }}>
                                        <Tick />
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Insurance</Text>
                                </View>
                                <View style={{ flexDirection: 'row', marginLeft: 16, alignItems: 'center', padding: 8, gap: 8, justifyContent: 'space-evenly' }}>
                                    <View style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'center' }}>
                                        <Tick />
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Monitoring</Text>
                                </View>
                            </View>
                            <View style={{ flexDirection: 'row' }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', padding: 8, gap: 8, justifyContent: 'space-evenly' }}>
                                    <View style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'center' }}>
                                        <Tick />
                                    </View>
                                    <Text style={[textStyles.bodyB3, { color: 'black' }]}>Finance</Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>
                <View style={styles.bottomEmptyView}>
                    <View style={{ top: 12, left: 8 }}>
                        <Text style={[textStyles.headingH7, { color: 'black' }]}>Similar warehouses</Text>
                    </View>
                    <View style={{ top: 47, position: 'absolute' }}>
                        <ScrollView horizontal>
                            <View style={{ marginHorizontal: 8, borderRadius: 8, borderWidth: 1 }}>
                                <View style={{ width: 263, height: 126, borderTopLeftRadius: 8, borderTopRightRadius: 8, backgroundColor: 'brown' }}>
                                    <Image source={{ uri: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1717372800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=SeCb2zn23HyRPqCyiXG10b3PuCPoMWE0zCCr2Vz1Wo-GQ5gkNtBX1wlFJ9wEIdDsRifbcuu9ofJW9ujmOYilnrMAVN2iWdPsKVZM7q1TCGY~2iYuFHqszpzXFik7WkokC1m83JEjH5oHjKcBTZDsP6Cv0StFRZkzI1LjyH1U1AUXiz27C~6rUMhA8BK5LiZcwjIk2YNuiFG-IqTfiKlORrStMwdOTHkyowQZx7VsLDOmFNMjGf6ZUAjWgCFV1Nk3xUPcz5iP1ZfrxoHH-UAL4PMfaOa7vbK3ZvsNclx4zQlALZLg0HfrYBU5lu6XSFCSWpMo4zF4Vky36mTRhctGOg__' }} style={{ width: '100%', height: '100%', borderTopRightRadius: 8, borderTopLeftRadius: 8 }}></Image>
                                </View>
                                <View style={{ paddingVertical: 12, paddingHorizontal: 8, justifyContent: 'space-between', alignItems: 'flex-end', flexDirection: 'row' }}>
                                    <View style={{ gap: 4 }}>
                                        <View ><Text style={[textStyles.headingH6_5, { color: 'black' }]}>{warehouse.warehouse_name}</Text></View>
                                        <View style={{ flexDirection: 'row', alignItems: 'center' }} ><View style={{ padding: 5 }}><Location /></View><View style={{ flexDirection: 'column' }}><Text style={[textStyles.bodyB3, { width: 'auto', color: 'black' }]}>Alipur, Delhi</Text></View></View>
                                    </View>
                                    <View style={{ gap: 4, height: 38, width: 39 }}>
                                        <View ><Text style={{ fontFamily: 'Poppins-Regular', fontSize: 16, fontWeight: '500', lineHeight: 18, color: 'black' }}>₹ 0.3</Text></View>
                                        <View><Text style={textStyles.bodyB4}>₹ 5/km</Text></View>
                                    </View>
                                </View>
                            </View>
                            <View style={{ marginHorizontal: 8, borderRadius: 8, borderWidth: 1 }}>
                                <View style={{ width: 263, height: 126, borderTopLeftRadius: 8, borderTopRightRadius: 8, backgroundColor: 'brown' }}>
                                    <Image source={{ uri: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1717372800&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=SeCb2zn23HyRPqCyiXG10b3PuCPoMWE0zCCr2Vz1Wo-GQ5gkNtBX1wlFJ9wEIdDsRifbcuu9ofJW9ujmOYilnrMAVN2iWdPsKVZM7q1TCGY~2iYuFHqszpzXFik7WkokC1m83JEjH5oHjKcBTZDsP6Cv0StFRZkzI1LjyH1U1AUXiz27C~6rUMhA8BK5LiZcwjIk2YNuiFG-IqTfiKlORrStMwdOTHkyowQZx7VsLDOmFNMjGf6ZUAjWgCFV1Nk3xUPcz5iP1ZfrxoHH-UAL4PMfaOa7vbK3ZvsNclx4zQlALZLg0HfrYBU5lu6XSFCSWpMo4zF4Vky36mTRhctGOg__' }} style={{ width: '100%', height: '100%', borderTopRightRadius: 8, borderTopLeftRadius: 8 }}></Image>
                                </View>
                                <View style={{ paddingVertical: 12, paddingHorizontal: 8, justifyContent: 'space-between', alignItems: 'flex-end', flexDirection: 'row' }}>
                                    <View style={{ gap: 4 }}>
                                        <View ><Text style={[textStyles.headingH6_5, { color: 'black' }]}>{warehouse.warehouse_name}</Text></View>
                                        <View style={{ flexDirection: 'row', alignItems: 'center' }} ><View style={{ padding: 5 }}><Location /></View><View style={{ flexDirection: 'column' }}><Text style={[textStyles.bodyB3, { width: 'auto', color: 'black' }]}>Alipur, Delhi</Text></View></View>
                                    </View>
                                    <View style={{ gap: 4, height: 38, width: 39 }}>
                                        <View ><Text style={{ fontFamily: 'Poppins-Regular', fontSize: 16, fontWeight: '500', lineHeight: 18, color: 'black' }}>₹ 0.3</Text></View>
                                        <View><Text style={textStyles.bodyB4}>₹ 5/km</Text></View>
                                    </View>
                                </View>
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
                    <Text style={[textStyles.headingH6_5, { color: 'black' }]}>To pay : ₹ {calculateTotalCost(warehouse,Bookingdata?.SelectedCommodity,Bookingdata?.numberOfBags,Bookingdata?.SelectedBagsize,5)}</Text>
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
