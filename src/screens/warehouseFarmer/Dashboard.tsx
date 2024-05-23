import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import React, {useState} from 'react';
import HomeHeader from '../../components/HomeHeader';
import NavBar from '../../components/NavBar';
import HomeMenu from '../../components/HomeMenu';
import HomeNotification from '../../components/HomeNotification';
import {useNavigation, NavigationProp} from '@react-navigation/native';
import Dropdown from '../../assets/Dropdown';
import { VictoryBar, VictoryChart, VictoryTheme } from "victory-native";

// add range option in bookings page too
export default function Dashboard() {
  const width = Dimensions.get('window').width;
  const height = Dimensions.get('window').height;
  const navigation = useNavigation<NavigationProp<Record<string, object>>>();
  const [menu, setMenu] = useState<boolean>(false);
  const [notification, setNotification] = useState<boolean>(false);
  const [range, setRange] = useState('Last 3 months');
  const [toggleRange, setToggleRange] = useState(false);
  const rangeOptions = [
    'Today',
    'This week',
    'This month',
    'Last 3 months',
    'Last 6 months',
    'Last 1 year',
  ];
  const dashboardOptions = [
    ['Current\nbookings', '0', '#FFE4F2'],
    ['Total\nbookings', '6', '#C8FFF5'],
    ['Total\ngoods', '57 MT', '#FFE3AC'],
    ['Pending\nrequests', '3', '#FFE4F2'],
    ['Approved\nrequests', '3', '#C8FFF5'],
    ['Rejected\nrequests', '0', '#FFE3AC'],
  ];
  // const data=[ {value:10}, {value:37}, {value:57}]
  // const xlabels = ["Feb","Mar","Apr"]
  //   const ylabels = ["10","20","30","40","50","60","1"]
  const data = [
    {quarter: 1, earnings: 13000},
    {quarter: 2, earnings: 16500},
    {quarter: 3, earnings: 14250},
    {quarter: 4, earnings: 19000},
  ];

  const handleMenu = () => {
    setMenu(!menu);
  };
  const handleNotification = () => {
    setNotification(!notification);
  };
  const handleToggleRange = () => {
    setToggleRange(!toggleRange);
  };
  // changing the content based on range functionality here
  const handleRange = (newRange: string) => {
    setRange(newRange);
    setToggleRange(!toggleRange);
  };
  const renderDropdownOptions = (option: string) => {
    return (
      <TouchableOpacity
        style={styles.dropDownOptions}
        onPress={() => handleRange(option)}>
        <Text style={styles.dropDownText}>{option}</Text>
      </TouchableOpacity>
    );
  };
  const renderDashboardOptions = (options: string[]) => {
    return (
      <View style={[styles.dashboardOption, {backgroundColor: options[2]}]}>
        <Text style={styles.dashboardOptionText}>{options[0]}</Text>
        <Text style={styles.dashboardOptionNumber}>{options[1]}</Text>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <HomeHeader
        menuCallBack={handleMenu}
        notificationCallBack={handleNotification}
      />
      <View style={styles.dashboardContainer}>
        <Text style={styles.heading}>My bookings</Text>
        <View style={styles.navigationButtonContainer}>
          <TouchableOpacity style={styles.focusButton}>
            <Text style={styles.buttonText}>Booking analytics</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.idleButton}>
            <Text style={styles.buttonTextIdle}>Bookings</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.dropDownContainer}>
          <TouchableOpacity
            onPress={handleToggleRange}
            style={styles.dropDownButton}>
            <Text style={styles.dropDownText}>{range}</Text>
            <Dropdown />
          </TouchableOpacity>
          {toggleRange && (
            <View style={styles.dropDownOptionsContainer}>
              {rangeOptions.map(option => renderDropdownOptions(option))}
            </View>
          )}
        </View>
        <View style={styles.dashboardOptionsContainer}>
          <View style={styles.dashboardOptionRowContainer}>
            {dashboardOptions
              .splice(0, 3)
              .map(option => renderDashboardOptions(option))}
          </View>
          <View style={styles.dashboardOptionRowContainer}>
            {dashboardOptions
              .splice(0, 3)
              .map(option => renderDashboardOptions(option))}
          </View>
        </View>

        <View style={styles.graphContainer}>
        <VictoryChart width={width*.8} height={300}>
        <VictoryBar data={data} x="quarter" y="earnings" />
      </VictoryChart>
          <View
            style={{
              flexDirection: 'row',
              width: '60%',
              alignItems: 'center',
            }}>
            
            <View
              style={{
                width: 16,
                aspectRatio: 1,
                backgroundColor: '#6AC1FF',
                marginRight: 5,
                borderRadius: 4,
              }}></View>
            <Text style={styles.dashboardOptionText}>Bookings in MT</Text>
          </View>
        </View>
      </View>
      
      <NavBar variant="user" current="Home" navigation={navigation} />
      <Modal visible={menu} transparent={true}>
        <HomeMenu
          variant="user"
          exitCallBack={handleMenu}
          navigation={navigation}
        />
      </Modal>
      <Modal visible={notification} transparent={true}>
        <HomeNotification exitCallBack={handleNotification} Notification={[]} />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: 'white'},
  heading: {
    fontFamily: 'Poppins-SemiBold',
    color: 'black',
    fontSize: 20,
  },
  navigationButtonContainer: {
    flexDirection: 'row',
    width: '100%',
    height: '5.5%',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
  },
  focusButton: {
    width: '47%',
    height: '100%',
    backgroundColor: '#0038FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  },
  idleButton: {
    width: '47%',
    height: '100%',
    backgroundColor: '#F7F7F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: 'Poppins-Regular',
    color: 'white',
    fontSize: 16,
  },
  buttonTextIdle: {
    fontFamily: 'Poppins-Regular',
    color: '#989E9A',
    fontSize: 16,
  },
  dashboardContainer: {flexGrow: 1, alignItems: 'center'},
  dropDownContainer: {
    height: '4%',
    width: '40%',
    marginTop: 24,
    alignSelf: 'flex-end',
  },
  dropDownButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropDownText: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    fontSize: 14,
    marginRight: 8,
  },
  dropDownOptionsContainer: {
    backgroundColor: 'white',
    width: '90%',
    zIndex: 2,
    position: 'absolute',
    top: '110%',
    height: '760%',
    paddingVertical: '5%',
    borderColor: '#989E9A',
    borderWidth: 1,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 5, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropDownOptions: {height: '16.66%', width: '80%', justifyContent: 'center'},
  optionsContainer: {
    // flex: 1,
    // alignItems: 'center',
    // justifyContent: 'center',
  },
  dashboardOptionsContainer: {
    width: '100%',
    height: '30%',
    paddingHorizontal: '4%',
    justifyContent: 'space-between',
    marginTop: 5,
    marginBottom: 10,
  },
  dashboardOptionRowContainer: {
    width: '100%',
    height: '46%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dashboardOption: {
    width: '28.66%',
    height: '100%',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dashboardOptionText: {
    fontFamily: 'NotoSerif-Regular',
    color: 'black',
    fontSize: 14,
    textAlign: 'center',
  },
  dashboardOptionNumber: {
    fontFamily: 'Poppins-SemiBold',
    color: 'black',
    fontSize: 16,
  },
  graphContainer: {
    // width:"auto",
    // alignItems:"center",
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#E0E1E1',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: '1%',
    // justifyContent:"center",
    // backgroundColor: 'black',
    height: '22.5%',
    width: '100%',
    // flexGrow:1,
  },
  //   graphInnerContainer:{
  //     borderWidth:1,
  //     borderColor:"#E0E1E1",
  //     width:"72%",
  //     padding:"2%",
  //     // height:"75%",
  //     alignItems:"center",
  //     justifyContent:"center",
  //   }
});
