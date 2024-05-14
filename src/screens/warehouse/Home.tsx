<<<<<<< HEAD
import { Dimensions, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useRef, useState } from 'react'
import HomeHeader from '../../components/HomeHeader'
import CustomButton from '../../components/CustomButton'
import { Calendar } from 'react-native-calendars'
import EmailInput from '../../components/EmailInput'
import CustomInput from '../../components/CustomInput'
import CustomImageCarousal from '../../components/CustomImageCarousalLandscape'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import textStyles from '../../components/textStyles'
import Search from '../../assets/Search'
=======
import {
  Dimensions,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useRef, useState} from 'react';
import HomeHeader from '../../components/HomeHeader';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import CustomButton from '../../components/CustomButton';
import {Calendar} from 'react-native-calendars';
import EmailInput from '../../components/EmailInput';
import CustomInput from '../../components/CustomInput';
import CustomImageCarousal from '../../components/CustomImageCarousalLandscape';
import {NavigationProp, useNavigation} from '@react-navigation/native';
>>>>>>> 6cd7ae17c4bcdc29ba342e8668cca84d648f7d0e

interface DateObject {
  dateString: string;
  day: number;
  month: number;
  timestamp: number;
  year: number;
}

const {width, height} = Dimensions.get('window');
const Home = () => {
  const [isClickedCommodity, setIsClickedCommodity] = useState<
    boolean | undefined
  >(false);
  const [isClickedUnit, setIsClickedUnit] = useState<boolean | undefined>(
    false,
  );
  const [isClickedBagsize, setIsClickedBagsize] = useState<boolean | undefined>(
    false,
  );
  const [showCalender, setshowCalender] = useState<boolean>(false);
  const [ModalType, setModalType] = useState<string>('');
  const [SelectedCommodity, setSelectedCommodity] = useState<string>('');
  const [SelectedUnit, setSelectedUnit] = useState<string>('');
  const [SelectedBagsize, setSelectedBagsize] = useState<string>('');
  const [startDate, setStartDate] = useState<DateObject | null>(null);
  const [endDate, setEndDate] = useState<DateObject | null>(null);
  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const handleMenu = () => {
    setMenu(!menu);
  };
  const handleNotification = () => {
    setNotification(!notification);
  };
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();

  const explore = [
    {id: 1, color: '#C8FFF5'},
    {id: 2, color: '#FFE4F2'},
    {id: 3, color: '#C8FFF5'},
  ];
  const Commodities = [
    {commodity: 'Bajra', code: 'BJ1', iso: 'BJF1'},
    {commodity: 'Wheat', code: 'WH1', iso: 'WHF1'},
    {commodity: 'Ajwain', code: 'AJ1', iso: 'AJF1'},
    {commodity: 'Rice', code: 'RC1', iso: 'RCF1'},
    {commodity: 'Jowar', code: 'JW1', iso: 'JWF1'},
    {commodity: 'Bajra', code: 'BJ1', iso: 'BJF1'},
    {commodity: 'Wheat', code: 'WH1', iso: 'WHF1'},
    {commodity: 'Ajwain', code: 'AJ1', iso: 'AJF1'},
    {commodity: 'Rice', code: 'RC1', iso: 'RCF1'},
    {commodity: 'Jowar', code: 'JW1', iso: 'JWF1'},
  ];
  const Unit = [{unit: 'MT'}, {unit: 'QT'}];
  const BagSize = [
    {BagSize: '25 kg bag'},
    {BagSize: '50 kg bag'},
    {BagSize: '75 kg bag'},
    {BagSize: '100 kg bag'},
  ];

  const handleChangeDate = (date: DateObject) => {
    setshowCalender(false);
    ModalType === 'START_DATE' ? setStartDate(date) : setEndDate(date);
    setModalType('');
  };

  const handlePressedStartDate = () => {
    setIsClickedUnit(false);
    setIsClickedBagsize(false);
    setIsClickedCommodity(false);
    ModalType == 'END_DATE'
      ? (setModalType('START_DATE'),
        showCalender == false ? setshowCalender(true) : setshowCalender(true))
      : (setshowCalender(!showCalender), setModalType('START_DATE'));
  };
  const handlePressedEndDate = () => {
    setIsClickedUnit(false);
    setIsClickedBagsize(false);
    setIsClickedCommodity(false);
    ModalType == 'START_DATE'
      ? (setModalType('END_DATE'),
        showCalender == false ? setshowCalender(true) : setshowCalender(true))
      : (setshowCalender(!showCalender), setModalType('END_DATE'));
  };
  return (
    <View style={styles.container}>
      <HomeHeader
        menuCallBack={handleMenu}
        notificationCallBack={handleNotification}
      />

<<<<<<< HEAD
    const handlePressedStartDate = () => {
        setIsClickedUnit(false)
        setIsClickedBagsize(false)
        setIsClickedCommodity(false)
        ModalType == 'END_DATE' ? (
            setModalType('START_DATE'),
            showCalender == false ? setshowCalender(true) : setshowCalender(true)
        ) : (

            setshowCalender(!showCalender),
            setModalType('START_DATE')
        );
    }
    const handlePressedEndDate = () => {
        setIsClickedUnit(false)
        setIsClickedBagsize(false)
        setIsClickedCommodity(false)
        ModalType == 'START_DATE' ? (
            setModalType('END_DATE'),
            showCalender == false ? setshowCalender(true) : setshowCalender(true)
        ) : (
            setshowCalender(!showCalender),
            setModalType('END_DATE')
        );
    }

    return (
        <View style={styles.container}>
            <HomeHeader />

            <ScrollView scrollEnabled={!isClickedCommodity}>
                <View style={styles.content}>
                    <View style={styles.SearchContainer}>
                        <Text style={textStyles.bodyB3}>Look for the available warehouses in 30 km radius</Text>
                        <View style={{ width: '100%', borderWidth: 0.5, borderRadius: 8, height: '7%', justifyContent: 'center', padding: -10 }}><CustomInput PlaceHolder='Location' component={() =>
                            <View style={{ justifyContent: 'center', marginLeft: 15 }}>
                                <Search color={'#545554'} props={undefined} />
                            </View>
                        } /></View>
                        <View style={{ width: '100%', height: '7%', justifyContent: 'space-between', flexDirection: 'row' }}>
                            <TouchableOpacity onPress={handlePressedStartDate} style={{ width: '48%', borderWidth: 0.5, height: '100%', borderRadius: 8, justifyContent: 'center' }}><Text>{startDate == null ? 'Start Date' : startDate.dateString}</Text></TouchableOpacity>
                            <TouchableOpacity onPress={handlePressedEndDate} style={{ width: '48%', borderWidth: 0.5, height: '100%', borderRadius: 8, justifyContent: 'center' }}><Text>{endDate == null ? 'End date' : endDate.dateString}</Text></TouchableOpacity>
                        </View>
                        {showCalender ? <View style={styles.calender} >
                            <Calendar style={{ borderRadius: 8, elevation: 4 }}
                                onDayPress={handleChangeDate}
                                markedDates={{
                                    [ModalType === 'START_DATE' ? (startDate?.dateString || "defaultStartDate") : (endDate?.dateString || "defaultEndDate")]: {
                                        selected: true, selectedColor: '#0C447D', selectedTextColor: '#FFFFFF'
                                    }
                                }}
                                hideExtraDays={true}
                            />
                        </View> : <></>}
                        <TouchableOpacity style={{ borderWidth: 0.5, width: '100%', borderRadius: 8, height: '7%', justifyContent: 'center' }} onPress={() => { setIsClickedCommodity(!isClickedCommodity), setIsClickedUnit(false), setIsClickedBagsize(false) }}>
                            <Text style={{ fontWeight: '600' }}>
                                {SelectedCommodity == '' ? 'Commodity' : SelectedCommodity}
                            </Text>
                        </TouchableOpacity>
                        {isClickedCommodity ? <ScrollView showsVerticalScrollIndicator={false} style={styles.commodityScrollView}>
                            {Commodities.map((item, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={{ width: '100%', borderRadius: 8, height: 50, justifyContent: 'center' }}
                                    onPress={() => {
                                        setSelectedCommodity(item.commodity);
                                        setIsClickedCommodity(!isClickedCommodity)
                                    }}>
                                    <Text style={{ fontWeight: 'bold', paddingLeft: 20 }}>{item.commodity}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView> : <></>}
                        <View style={{ width: '100%', height: '7%', justifyContent: 'space-between', flexDirection: 'row' }}>
                            <View style={{ width: '60%', height: '100%', borderWidth: 0.5, borderRadius: 8, justifyContent: 'center' }}><CustomInput PlaceHolder='Weight' /></View>
                            <TouchableOpacity style={{ width: '35%', borderWidth: 0.5, height: '100%', borderRadius: 8, justifyContent: 'center' }} onPress={() => setIsClickedUnit(!isClickedUnit)}><Text>{SelectedUnit == '' ? 'Unit' : SelectedUnit}</Text></TouchableOpacity>
                        </View>
                        {isClickedUnit ? <ScrollView showsVerticalScrollIndicator={false} style={styles.UnitScrollView}>
                            {Unit.map((item, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={{ width: '100%', borderRadius: 8, height: 31, marginVertical: 9, justifyContent: 'center' }}
                                    onPress={() => {
                                        setSelectedUnit(item.unit);
                                        setIsClickedUnit(!isClickedUnit)
                                    }}>
                                    <Text style={{ fontWeight: 'bold', paddingLeft: 20 }}>{item.unit}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView> : <></>}
                        <View style={{ width: '100%', height: '7%', justifyContent: 'space-between', flexDirection: 'row' }}>
                            <View style={{ width: '60%', height: '100%', borderWidth: 0.5, borderRadius: 8, justifyContent: 'center' }}><CustomInput PlaceHolder='No. of bags' /></View>
                            <TouchableOpacity style={{ width: '35%', borderWidth: 0.5, height: '100%', borderRadius: 8, justifyContent: 'center' }} onPress={() => setIsClickedBagsize(!isClickedBagsize)}><Text>{SelectedBagsize == '' ? 'Bag size' : SelectedBagsize}</Text></TouchableOpacity>
                        </View>
                        {isClickedBagsize ? <ScrollView showsVerticalScrollIndicator={false} style={styles.BagSizeScrollView}>
                            {BagSize.map((item, index) => (
                                <TouchableOpacity
                                    key={index}
                                    style={{ width: '100%', borderRadius: 8, height: 31, marginVertical: 9, justifyContent: 'center' }}
                                    onPress={() => {
                                        setSelectedBagsize(item.BagSize);
                                        setIsClickedBagsize(!isClickedBagsize)
                                    }}>
                                    <Text style={{ fontWeight: 'bold', paddingLeft: 20 }}>{item.BagSize}</Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView> : <></>}
                        <CustomButton role='iButton' text='Search' txtcolor='#FFFFFF' bgcolor='#0C447D' borderColor='#0C447D' onPress={() => navigation.navigate('SearchResult', {})} />

                        <View style={styles.ExploreContainer}>
                            <View style={{ width: '100%', height: '12%', marginLeft: 17, justifyContent: 'space-between', flexDirection: 'row' }}><Text style={{ fontWeight: '600', fontSize: 20, lineHeight: 24, color: '#1C1C1C' }}>Explore our other services</Text></View>
                            <CustomImageCarousal data={explore} autoPlay={false} pagination={true} />
                        </View>
                    </View>
                </View>
            </ScrollView>
=======
      <ScrollView scrollEnabled={!isClickedCommodity}>
        <View style={styles.content}>
          <View style={styles.SearchContainer}>
            <Text
              style={{
                fontWeight: '400',
                fontSize: 14,
                lineHeight: 21,
                fontFamily: 'Noto Serif',
              }}>
              Look for the available warehouses in 30 km radius
            </Text>
            <View
              style={{
                width: '100%',
                borderWidth: 0.5,
                borderRadius: 8,
                height: '7%',
                justifyContent: 'center',
                padding: -10,
              }}>
              <CustomInput PlaceHolder="Location" />
            </View>
            <View
              style={{
                width: '100%',
                height: '7%',
                justifyContent: 'space-between',
                flexDirection: 'row',
              }}>
              <TouchableOpacity
                onPress={handlePressedStartDate}
                style={{
                  width: '48%',
                  borderWidth: 0.5,
                  height: '100%',
                  borderRadius: 8,
                  justifyContent: 'center',
                }}>
                <Text>
                  {startDate == null ? 'Start Date' : startDate.dateString}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handlePressedEndDate}
                style={{
                  width: '48%',
                  borderWidth: 0.5,
                  height: '100%',
                  borderRadius: 8,
                  justifyContent: 'center',
                }}>
                <Text>{endDate == null ? 'End date' : endDate.dateString}</Text>
              </TouchableOpacity>
            </View>
            {showCalender ? (
              <View style={styles.calender}>
                <Calendar
                  style={{borderRadius: 8, elevation: 4}}
                  onDayPress={handleChangeDate}
                  markedDates={{
                    [ModalType === 'START_DATE'
                      ? startDate?.dateString || 'defaultStartDate'
                      : endDate?.dateString || 'defaultEndDate']: {
                      selected: true,
                      selectedColor: '#0C447D',
                      selectedTextColor: '#FFFFFF',
                    },
                  }}
                  hideExtraDays={true}
                />
              </View>
            ) : (
              <></>
            )}
            <TouchableOpacity
              style={{
                borderWidth: 0.5,
                width: '100%',
                borderRadius: 8,
                height: '7%',
                justifyContent: 'center',
              }}
              onPress={() => {
                setIsClickedCommodity(!isClickedCommodity),
                  setIsClickedUnit(false),
                  setIsClickedBagsize(false);
              }}>
              <Text style={{fontWeight: '600'}}>
                {SelectedCommodity == '' ? 'Commodity' : SelectedCommodity}
              </Text>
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
                    <Text style={{fontWeight: 'bold', paddingLeft: 20}}>
                      {item.commodity}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            ) : (
              <></>
            )}
            <View
              style={{
                width: '100%',
                height: '7%',
                justifyContent: 'space-between',
                flexDirection: 'row',
              }}>
              <View
                style={{
                  width: '60%',
                  height: '100%',
                  borderWidth: 0.5,
                  borderRadius: 8,
                  justifyContent: 'center',
                }}>
                <CustomInput PlaceHolder="Weight" />
              </View>
              <TouchableOpacity
                style={{
                  width: '35%',
                  borderWidth: 0.5,
                  height: '100%',
                  borderRadius: 8,
                  justifyContent: 'center',
                }}
                onPress={() => setIsClickedUnit(!isClickedUnit)}>
                <Text>{SelectedUnit == '' ? 'Unit' : SelectedUnit}</Text>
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
                    <Text style={{fontWeight: 'bold', paddingLeft: 20}}>
                      {item.unit}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            ) : (
              <></>
            )}
            <View
              style={{
                width: '100%',
                height: '7%',
                justifyContent: 'space-between',
                flexDirection: 'row',
              }}>
              <View
                style={{
                  width: '60%',
                  height: '100%',
                  borderWidth: 0.5,
                  borderRadius: 8,
                  justifyContent: 'center',
                }}>
                <CustomInput PlaceHolder="No. of bags" />
              </View>
              <TouchableOpacity
                style={{
                  width: '35%',
                  borderWidth: 0.5,
                  height: '100%',
                  borderRadius: 8,
                  justifyContent: 'center',
                }}
                onPress={() => setIsClickedBagsize(!isClickedBagsize)}>
                <Text>
                  {SelectedBagsize == '' ? 'Bag size' : SelectedBagsize}
                </Text>
              </TouchableOpacity>
            </View>
            {isClickedBagsize ? (
              <ScrollView
                showsVerticalScrollIndicator={false}
                style={styles.BagSizeScrollView}>
                {BagSize.map((item, index) => (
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
                      setSelectedBagsize(item.BagSize);
                      setIsClickedBagsize(!isClickedBagsize);
                    }}>
                    <Text style={{fontWeight: 'bold', paddingLeft: 20}}>
                      {item.BagSize}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            ) : (
              <></>
            )}
            <CustomButton
              role="iButton"
              text="Search"
              txtcolor="#FFFFFF"
              bgcolor="#0C447D"
              borderColor="#0C447D"
              onPress={() => navigation.navigate('SearchResult', {})}
            />
>>>>>>> 6cd7ae17c4bcdc29ba342e8668cca84d648f7d0e

            <View style={styles.ExploreContainer}>
              <View
                style={{
                  width: '100%',
                  height: '12%',
                  marginLeft: 17,
                  justifyContent: 'space-between',
                  flexDirection: 'row',
                }}>
                <Text
                  style={{
                    fontWeight: '600',
                    fontSize: 20,
                    lineHeight: 24,
                    color: '#1C1C1C',
                  }}>
                  Explore our other services
                </Text>
              </View>
              <CustomImageCarousal
                data={explore}
                autoPlay={false}
                pagination={true}
              />
            </View>
          </View>
        </View>
      </ScrollView>
      <Modal visible={menu} transparent={true}>
        <HomeMenu exitCallBack={handleMenu} />
      </Modal>
      <Modal visible={notification} transparent={true}>
        <HomeNotification exitCallBack={handleNotification} />
      </Modal>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    margin: '4.5%',
    flex: 1,
    width: '91.5%',
    height: height,
    marginBottom: '30%',
    // backgroundColor: 'blue',
    justifyContent: 'space-between',
  },
  SearchContainer: {
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    height: '110%',
    // backgroundColor: 'purple'
  },
  ExploreContainer: {
    width: '110%',
    height: '42%',
    // backgroundColor: 'purple'
  },
  calender: {
    backgroundColor: 'white',
    width: '100%',
    zIndex: 1,
    position: 'absolute',
    top: '23%',
    // left: '5%',
    borderWidth: 0.5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 5, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  commodityScrollView: {
    backgroundColor: 'white',
    width: '100%',
    zIndex: 1,
    position: 'absolute',
    top: '32%',
    // left: '5%',
    height: 443,
    borderWidth: 0.5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 5, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  UnitScrollView: {
    backgroundColor: 'white',
    width: '35%',
    zIndex: 1,
    position: 'absolute',
    top: '40%',
    left: '65%',
    height: 'auto',
    borderWidth: 0.5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 5, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  BagSizeScrollView: {
    backgroundColor: 'white',
    width: '35%',
    zIndex: 1,
    position: 'absolute',
    top: '49%',
    left: '65%',
    height: 'auto',
    borderWidth: 0.5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 5, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
