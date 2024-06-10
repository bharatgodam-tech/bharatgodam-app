import {
  Dimensions,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import HomeHeader from '../../components/HomeHeader';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import textStyles from '../../components/textStyles';
import {black} from 'react-native-paper/lib/typescript/styles/themes/v2/colors';
import Location from '../../assets/Location';
import NavBar from '../../components/NavBar';
import Calender from '../../assets/Calender';
import Logistic from '../../assets/Logistic';
import Weight from '../../assets/Weight';
import TimeTruck from '../../assets/TimeTruck';
import ButtonWithAutoWidth from '../../components/ButtonWithAutoWidth';

const {width, height} = Dimensions.get('window');

const MyBooking = () => {
  const data = [
    {
      warehouseName: 'Janko warehouseA',
      warehouseLocation: 'Araria, Bihar',
      availableCapacity: '788.00 MT',
      totalCapacity: '988.00 MT',
      price: '₹0.3',
      bagSize: '/25 kg bag/day',
      img: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=oc9omMvCP1CyruQrOc4kl93OnnmNaVMKFReCw6a9OzC256GJEFi3b9d3lOwRtJRKFgzzVUTl8rJeXIuuLS-fBd0R7qqf7zBSUDg8tRp-LX6hs3EJE7LXBXmp4engZXxkaG32ovOXp6nIbr5CjiubKGUT~~nA1If6elwxT14Zob-AnKVVR--A7WuY06~0IRfTQkClYc1oPcwoZvocR9YXvBnEQ-1T~vg2JQ3s1vh4zGWH3wAs6SAodVUZXKPuaH-DXw5igS3jyO1yS9a8ibrjuGEjBHsJpn-WeiFmZTt-O3hMflvobGF4qAzg7XKAZcK9X4R1S-f6UgEYjlOiG8eU-g__',
      transportCharge: '+₹5/km transport charge',
      status: 'Accepted',
    },
    {
      warehouseName: 'Janko warehouseA',
      warehouseLocation: 'Araria, Bihar',
      availableCapacity: '788.00 MT',
      totalCapacity: '988.00 MT',
      price: '₹0.3',
      bagSize: '/25 kg bag/day',
      img: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=oc9omMvCP1CyruQrOc4kl93OnnmNaVMKFReCw6a9OzC256GJEFi3b9d3lOwRtJRKFgzzVUTl8rJeXIuuLS-fBd0R7qqf7zBSUDg8tRp-LX6hs3EJE7LXBXmp4engZXxkaG32ovOXp6nIbr5CjiubKGUT~~nA1If6elwxT14Zob-AnKVVR--A7WuY06~0IRfTQkClYc1oPcwoZvocR9YXvBnEQ-1T~vg2JQ3s1vh4zGWH3wAs6SAodVUZXKPuaH-DXw5igS3jyO1yS9a8ibrjuGEjBHsJpn-WeiFmZTt-O3hMflvobGF4qAzg7XKAZcK9X4R1S-f6UgEYjlOiG8eU-g__',
      transportCharge: '+₹5/km transport charge',
      status: 'Accepted',
    },
    {
      warehouseName: 'Janko warehouseA',
      warehouseLocation: 'Araria, Bihar',
      availableCapacity: '788.00 MT',
      totalCapacity: '988.00 MT',
      price: '₹0.3',
      bagSize: '/25 kg bag/day',
      img: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=oc9omMvCP1CyruQrOc4kl93OnnmNaVMKFReCw6a9OzC256GJEFi3b9d3lOwRtJRKFgzzVUTl8rJeXIuuLS-fBd0R7qqf7zBSUDg8tRp-LX6hs3EJE7LXBXmp4engZXxkaG32ovOXp6nIbr5CjiubKGUT~~nA1If6elwxT14Zob-AnKVVR--A7WuY06~0IRfTQkClYc1oPcwoZvocR9YXvBnEQ-1T~vg2JQ3s1vh4zGWH3wAs6SAodVUZXKPuaH-DXw5igS3jyO1yS9a8ibrjuGEjBHsJpn-WeiFmZTt-O3hMflvobGF4qAzg7XKAZcK9X4R1S-f6UgEYjlOiG8eU-g__',
      transportCharge: '+₹5/km transport charge',
      status: 'Accepted',
    },
    {
      warehouseName: 'Janko warehouseP',
      warehouseLocation: 'Araria, Bihar',
      availableCapacity: '788.00 MT',
      totalCapacity: '988.00 MT',
      price: '₹0.3',
      bagSize: '/25 kg bag/day',
      img: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=oc9omMvCP1CyruQrOc4kl93OnnmNaVMKFReCw6a9OzC256GJEFi3b9d3lOwRtJRKFgzzVUTl8rJeXIuuLS-fBd0R7qqf7zBSUDg8tRp-LX6hs3EJE7LXBXmp4engZXxkaG32ovOXp6nIbr5CjiubKGUT~~nA1If6elwxT14Zob-AnKVVR--A7WuY06~0IRfTQkClYc1oPcwoZvocR9YXvBnEQ-1T~vg2JQ3s1vh4zGWH3wAs6SAodVUZXKPuaH-DXw5igS3jyO1yS9a8ibrjuGEjBHsJpn-WeiFmZTt-O3hMflvobGF4qAzg7XKAZcK9X4R1S-f6UgEYjlOiG8eU-g__',
      transportCharge: '+₹5/km transport charge',
      status: 'Pending',
    },
    {
      warehouseName: 'Janko warehouseP',
      warehouseLocation: 'Araria, Bihar',
      availableCapacity: '788.00 MT',
      totalCapacity: '988.00 MT',
      price: '₹0.3',
      bagSize: '/25 kg bag/day',
      img: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=oc9omMvCP1CyruQrOc4kl93OnnmNaVMKFReCw6a9OzC256GJEFi3b9d3lOwRtJRKFgzzVUTl8rJeXIuuLS-fBd0R7qqf7zBSUDg8tRp-LX6hs3EJE7LXBXmp4engZXxkaG32ovOXp6nIbr5CjiubKGUT~~nA1If6elwxT14Zob-AnKVVR--A7WuY06~0IRfTQkClYc1oPcwoZvocR9YXvBnEQ-1T~vg2JQ3s1vh4zGWH3wAs6SAodVUZXKPuaH-DXw5igS3jyO1yS9a8ibrjuGEjBHsJpn-WeiFmZTt-O3hMflvobGF4qAzg7XKAZcK9X4R1S-f6UgEYjlOiG8eU-g__',
      transportCharge: '+₹5/km transport charge',
      status: 'Pending',
    },
    {
      warehouseName: 'Janko warehouseP',
      warehouseLocation: 'Araria, Bihar',
      availableCapacity: '788.00 MT',
      totalCapacity: '988.00 MT',
      price: '₹0.3',
      bagSize: '/25 kg bag/day',
      img: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=oc9omMvCP1CyruQrOc4kl93OnnmNaVMKFReCw6a9OzC256GJEFi3b9d3lOwRtJRKFgzzVUTl8rJeXIuuLS-fBd0R7qqf7zBSUDg8tRp-LX6hs3EJE7LXBXmp4engZXxkaG32ovOXp6nIbr5CjiubKGUT~~nA1If6elwxT14Zob-AnKVVR--A7WuY06~0IRfTQkClYc1oPcwoZvocR9YXvBnEQ-1T~vg2JQ3s1vh4zGWH3wAs6SAodVUZXKPuaH-DXw5igS3jyO1yS9a8ibrjuGEjBHsJpn-WeiFmZTt-O3hMflvobGF4qAzg7XKAZcK9X4R1S-f6UgEYjlOiG8eU-g__',
      transportCharge: '+₹5/km transport charge',
      status: 'Pending',
    },
    {
      warehouseName: 'Janko warehouseR',
      warehouseLocation: 'Araria, Bihar',
      availableCapacity: '788.00 MT',
      totalCapacity: '988.00 MT',
      price: '₹0.3',
      bagSize: '/25 kg bag/day',
      img: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=oc9omMvCP1CyruQrOc4kl93OnnmNaVMKFReCw6a9OzC256GJEFi3b9d3lOwRtJRKFgzzVUTl8rJeXIuuLS-fBd0R7qqf7zBSUDg8tRp-LX6hs3EJE7LXBXmp4engZXxkaG32ovOXp6nIbr5CjiubKGUT~~nA1If6elwxT14Zob-AnKVVR--A7WuY06~0IRfTQkClYc1oPcwoZvocR9YXvBnEQ-1T~vg2JQ3s1vh4zGWH3wAs6SAodVUZXKPuaH-DXw5igS3jyO1yS9a8ibrjuGEjBHsJpn-WeiFmZTt-O3hMflvobGF4qAzg7XKAZcK9X4R1S-f6UgEYjlOiG8eU-g__',
      transportCharge: '+₹5/km transport charge',
      status: 'Rejected',
    },
    {
      warehouseName: 'Janko warehouseR',
      warehouseLocation: 'Araria, Bihar',
      availableCapacity: '788.00 MT',
      totalCapacity: '988.00 MT',
      price: '₹0.3',
      bagSize: '/25 kg bag/day',
      img: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=oc9omMvCP1CyruQrOc4kl93OnnmNaVMKFReCw6a9OzC256GJEFi3b9d3lOwRtJRKFgzzVUTl8rJeXIuuLS-fBd0R7qqf7zBSUDg8tRp-LX6hs3EJE7LXBXmp4engZXxkaG32ovOXp6nIbr5CjiubKGUT~~nA1If6elwxT14Zob-AnKVVR--A7WuY06~0IRfTQkClYc1oPcwoZvocR9YXvBnEQ-1T~vg2JQ3s1vh4zGWH3wAs6SAodVUZXKPuaH-DXw5igS3jyO1yS9a8ibrjuGEjBHsJpn-WeiFmZTt-O3hMflvobGF4qAzg7XKAZcK9X4R1S-f6UgEYjlOiG8eU-g__',
      transportCharge: '+₹5/km transport charge',
      status: 'Rejected',
    },
    {
      warehouseName: 'Janko warehouseR',
      warehouseLocation: 'Araria, Bihar',
      availableCapacity: '788.00 MT',
      totalCapacity: '988.00 MT',
      price: '₹0.3',
      bagSize: '/25 kg bag/day',
      img: 'https://s3-alpha-sig.figma.com/img/eda3/a744/06b063ca426f3e1483290b1c01ebba1d?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=oc9omMvCP1CyruQrOc4kl93OnnmNaVMKFReCw6a9OzC256GJEFi3b9d3lOwRtJRKFgzzVUTl8rJeXIuuLS-fBd0R7qqf7zBSUDg8tRp-LX6hs3EJE7LXBXmp4engZXxkaG32ovOXp6nIbr5CjiubKGUT~~nA1If6elwxT14Zob-AnKVVR--A7WuY06~0IRfTQkClYc1oPcwoZvocR9YXvBnEQ-1T~vg2JQ3s1vh4zGWH3wAs6SAodVUZXKPuaH-DXw5igS3jyO1yS9a8ibrjuGEjBHsJpn-WeiFmZTt-O3hMflvobGF4qAzg7XKAZcK9X4R1S-f6UgEYjlOiG8eU-g__',
      transportCharge: '+₹5/km transport charge',
      status: 'Rejected',
    },
  ];

  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [selectedButton, setSelectedButton] = useState(true);
  const [selectedStatusButton, setSelectedStatusButton] = useState('Accepted');

  const handlePress = (button: boolean | ((prevState: boolean) => boolean)) => {
    setSelectedButton(button);
  };
  const handlePressStatus = (button: React.SetStateAction<string>) => {
    setSelectedStatusButton(button);
  };
  const handleMenu = () => {
    setMenu(!menu);
  };
  const handleNotification = () => {
    setNotification(!notification);
  };
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();

  const renderContent = () => {
    let filteredData;
    switch (selectedStatusButton) {
      case 'Accepted':
        filteredData = data.filter(item => item.status === 'Accepted');
        break;
      case 'Pending':
        filteredData = data.filter(item => item.status === 'Pending');
        break;
      case 'Rejected':
        filteredData = data.filter(item => item.status === 'Rejected');
        break;
      default:
        filteredData = data;
    }

    return (
      <ScrollView>
        {filteredData.map((item, index) => (
          <View
            key={index}
            style={{
              width: 328,
              height: 'auto',
              borderRadius: 8,
              backgroundColor: '#FFFFFF',
            }}>
            <View style={{flexDirection: 'row'}}>
              <View
                style={{
                  width: 72,
                  height: 61.51,
                  backgroundColor: 'brown',
                  borderRadius: 8,
                }}>
                <Image
                  source={{uri: item.img}}
                  style={{width: '100%', height: '100%', borderRadius: 8}}
                />
              </View>
              <View style={{marginLeft: 8}}>
                <View>
                  <Text style={[textStyles.headingH6_5, {color: 'black'}]}>
                    {item.warehouseName}
                  </Text>
                </View>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <View style={{padding: 5}}>
                    <Location />
                  </View>
                  <Text style={[textStyles.bodyB3, {color: 'black'}]}>
                    {item.warehouseLocation}
                  </Text>
                </View>
              </View>
            </View>
            <View
              style={{
                marginTop: 16,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
              }}>
              <View style={{}}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <View style={{padding: 5}}>
                    <Calender />
                  </View>
                  <Text style={[textStyles.bodyB3, {color: 'black'}]}>
                    {' 27 Mar - 27 May'}
                  </Text>
                </View>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <View style={{padding: 5}}>
                    <Weight />
                  </View>
                  <Text style={[textStyles.bodyB3, {color: 'black'}]}>
                    {' 55 MT'}
                  </Text>
                </View>
              </View>
              <View style={{}}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <View style={{padding: 5}}>
                    <Logistic />
                  </View>
                  <Text style={[textStyles.bodyB3, {color: 'black'}]}>
                    {' 10 MT capacity truck'}
                  </Text>
                </View>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <View style={{padding: 5}}>
                    <TimeTruck />
                  </View>
                  <Text style={[textStyles.bodyB3, {color: 'black'}]}>
                    {' 22 Mar, Fri'}
                  </Text>
                </View>
              </View>
            </View>
            <View style={{flexDirection: 'row', marginVertical: 16}}>
              <Text>To pay</Text>
              <Text>₹ 36550</Text>
            </View>
            <View
              style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <View style={{width: '48%'}}>
                <ButtonWithAutoWidth
                  role="iButton"
                  text="Cancel booking"
                  borderColor="#07294B"
                  txtcolor="#07294B"
                  onPress={() => navigation.navigate('CancelBooking', {})}
                />
              </View>
              <View style={{width: '48%'}}>
                <ButtonWithAutoWidth
                  role="iButton"
                  text="View details"
                  bgcolor="#0C447D"
                  borderColor="#0C447D"
                  txtcolor="#FFFFFF"
                  onPress={() => {
                    switch (item.status) {
                      case 'Accepted':
                        navigation.navigate('AcceptedBookingDetails', {
                          data: item,
                        });
                        break;
                      // case 'Pending':
                      //     navigation.navigate('PendingBookingDetails', { data: item });
                      //     break;
                      case 'Rejected':
                        navigation.navigate('RejectedBookingDetails', {
                          data: item,
                        });
                        break;
                      default:
                        break;
                    }
                  }}
                />
              </View>
            </View>
            {/* <TouchableOpacity
                            onPress={() => navigation.navigate('WarehouseDetails', {
                                WarehouseName: item.warehouseName,
                                warehouseLocation: item.warehouseLocation,
                                availableCapacity: item.availableCapacity,
                                totalCapacity: item.totalCapacity
                            })}
                            style={{ width: 328, height: 160, borderBottomLeftRadius: 8, borderBottomRightRadius: 8, paddingHorizontal: 8, paddingVertical: 12, flexDirection: 'column', justifyContent: 'space-evenly' }}
                        >

                            <View>
                                <Text style={textStyles.bodyB4}>{item.availableCapacity} Available capacity</Text>
                            </View>
                            <View style={{ alignItems: 'flex-end' }}>
                                <View style={{ flexDirection: 'row', marginBottom: 4 }}>
                                    <Text style={[textStyles.headingH7, { color: 'black' }]}>{item.price}</Text>
                                    <Text style={[textStyles.bodyB4, { color: 'black' }]}>{item.bagSize}</Text>
                                </View>
                                <View>
                                    <Text style={textStyles.bodyB4}>{item.transportCharge}</Text>
                                </View>
                            </View>
                        </TouchableOpacity> */}
            <View
              style={{
                borderTopWidth: 1,
                borderColor: '#C1C4C2',
                marginVertical: 40,
              }}></View>
          </View>
        ))}
      </ScrollView>
    );
  };

  return (
    <View style={{flex: 1, backgroundColor: '#FFFFFF'}}>
      <HomeHeader
        menuCallBack={handleMenu}
        notificationCallBack={handleNotification}
      />
      <View style={styles.content}>
        <Text style={[textStyles.headingH6, {color: 'black'}]}>
          My bookings
        </Text>
        {selectedButton == false ? (
          <></>
        ) : (
          <>
            <View
              style={{
                flexDirection: 'row',
                marginTop: 24,
                height: 35,
                justifyContent: 'space-between',
              }}>
              <TouchableOpacity
                style={{
                  borderRadius: 8,
                  backgroundColor:
                    selectedStatusButton === 'Accepted' ? '#00A241' : '#F7F7F7',
                  padding: 8,
                  justifyContent: 'center',
                  height: 40,
                  width: 104,
                  alignItems: 'center',
                  borderWidth: selectedStatusButton === 'Accepted' ? 0 : 1,
                  borderColor:
                    selectedStatusButton === 'Accepted' ? '' : '#C1C4C2',
                }}>
                <Text
                  style={[
                    textStyles.headingH7,
                    {
                      color:
                        selectedStatusButton === 'Accepted'
                          ? '#ffffff'
                          : '#1C1C1C',
                    },
                  ]}
                  onPress={() => handlePressStatus('Accepted')}>
                  Accepted
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  borderRadius: 8,
                  backgroundColor:
                    selectedStatusButton === 'Pending' ? '#0038FF' : '#F7F7F7',
                  padding: 8,
                  justifyContent: 'center',
                  height: 40,
                  width: 104,
                  alignItems: 'center',
                  borderWidth: selectedStatusButton === 'Pending' ? 0 : 1,
                  borderColor:
                    selectedStatusButton === 'Pending' ? '' : '#C1C4C2',
                }}>
                <Text
                  style={[
                    textStyles.headingH7,
                    {
                      color:
                        selectedStatusButton === 'Pending'
                          ? '#ffffff'
                          : '#1C1C1C',
                    },
                  ]}
                  onPress={() => handlePressStatus('Pending')}>
                  Pending
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  borderRadius: 8,
                  backgroundColor:
                    selectedStatusButton === 'Rejected' ? '#FF5858' : '#F7F7F7',
                  padding: 8,
                  justifyContent: 'center',
                  height: 40,
                  width: 104,
                  alignItems: 'center',
                  borderWidth: selectedStatusButton === 'Rejected' ? 0 : 1,
                  borderColor:
                    selectedStatusButton === 'Rejected' ? '' : '#C1C4C2',
                }}>
                <Text
                  style={[
                    textStyles.headingH7,
                    {
                      color:
                        selectedStatusButton === 'Rejected'
                          ? '#ffffff'
                          : '#1C1C1C',
                    },
                  ]}
                  onPress={() => handlePressStatus('Rejected')}>
                  Rejected
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={{
                borderTopWidth: 1,
                borderColor: '#C1C4C2',
                marginVertical: 24,
              }}></View>
            <View style={{marginBottom: '15%'}}>{renderContent()}</View>
          </>
        )}
      </View>
      <NavBar current="MyBooking" />
      <Modal visible={menu} transparent={true}>
        <HomeMenu exitCallBack={handleMenu} />
      </Modal>
      <Modal visible={notification} transparent={true}>
        <HomeNotification exitCallBack={handleNotification} Notification={[]} />
      </Modal>
    </View>
  );
};

export default MyBooking;

const styles = StyleSheet.create({
  content: {
    marginHorizontal: '4.5%',
    flex: 1,
    width: '91.5%',
    height: height,
    marginBottom: '30%',
    // backgroundColor: 'blue',
    // justifyContent: 'space-between',
  },
});
