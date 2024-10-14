import {
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import HeaderComponent from '../../../components/Header';
import textStyles from '../../../components/textStyles';
//import {Checkbox, RadioButton} from 'react-native-paper';
import CustomInputText from '../../../components/CustomInputText';
import CustomButton from '../../../components/CustomButton';
import {FarmerBooking} from '../../../types/entities';
import {applyLoan, Booking} from '../../../service/api';
import axios from 'axios';
import { getToken } from '../../../utils/auth';
import DropdownInput from '../../../components/customDropdown';
import { formatDate } from '../../../utils/date';
import { convertDate } from '../../../utils/date';
import CheckBox from '../../../components/CheckBox';
import CustomCheckBox from '../../../components/customCheckBox';
import Toast from 'react-native-toast-message';
import { useNavigation } from '@react-navigation/native';


const {width, height} = Dimensions.get('window');

const token = getToken();
const ApplyLoan = () => {
  const navigation = useNavigation();
  const [isClickedBookingId, setIsClickedBookingId] = useState<
    boolean | undefined
  >(false);
  const [SelectedBookingId, setSelectedBookingId] = useState<string>('');
  // console.log(SelectedBookingId);
  const [selectedPledge, setSelectedPledge] = useState('');
  const [estimatedLoanAmount, setEstimatedLoanAmount] = useState('');
  const [bookings, setbookings] = useState<FarmerBooking[] | []>([]);
  const [SelectedBooking, setSelectedBooking] = useState<FarmerBooking | null>(
    null,
  );
  //const[SelectedBookingId, setSelectedBookingId] = useState()

  const fetchBookings = async () => {
    const response = await Booking.get_all_bookings_farmer();
    setbookings(response);
  };

  useEffect(() => {
    fetchBookings();
    // console.log(bookings);
  }, []);

  useEffect(() => {
    const fetchBookings=async ()=>{
      const response = await Booking.get_bookings_by_booking_id(SelectedBookingId);
      setSelectedBooking(response);
    };

    fetchBookings();
    // console.log(bookings);
  }, [SelectedBookingId]);

  const banks = [
    {id: '1', name: 'State Bank of India (SBI)'},
    {id: '2', name: 'Bank of Baroda'},
    {id: '3', name: 'Punjab National Bank (PNB)'},
    {id: '4', name: 'Bank of Maharashtra'},
    {id: '5', name: 'Canara Bank'},
    {id: '6', name: 'ICICI Bank'},
    {id: '7', name: 'Bank of India'},
    {id: '8', name: 'Central Bank of India'},
  ];

  const allFieldsFilled =
    SelectedBookingId !== '' &&
    selectedPledge.length > 0 &&
    estimatedLoanAmount !== '';

    const handleSendRequest = async () => {
      const body = {
        bookingId: '668a695006968386e05b11bc',
        pledge: selectedPledge,
        loanType: 'CROP-LOAN',
        loanAmount: estimatedLoanAmount,
        loanTerm: '10 months',
        interestRate: 5,
        disbursementDate: '20-09-2024',
        maturityDate: '29-09-2024',
      };
      try {
        const response = await applyLoan(body);
        console.log("🚀 ~ handleSendRequest ~ response:", response.data);
        Toast.show({
          type: 'success',
          text1: 'Loan Applied Successfully',
          text2: response.data.message,
        });
        navigation.goBack();
      } catch (error) {
        console.log('Error while applying for loan', error);
      }
    };
  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderComponent title="Apply loan" />
      <ScrollView style={{gap: 24, paddingHorizontal: 16}}>
        <DropdownInput items={bookings.map((item)=>(item._id))} selectedValue={SelectedBookingId} setSelectedValue={setSelectedBookingId} label='BookingId' placeholder='BookingId'/>
        {SelectedBooking && (
          <View style={styles.selectedBookingContainer}>
            <View style={styles.requestTextContainer}>
              <Text style={styles.desc}>Warehouse name</Text>
              <Text style={styles.value}>
                {SelectedBooking.warehouse.warehouse_name}
              </Text>
            </View>
            <View style={styles.requestTextContainer}>
              <Text style={styles.desc}>Warehouse ID</Text>
              <Text style={styles.value}>
                {SelectedBooking.warehouse.warehouse_id}
              </Text>
            </View>
            <View style={styles.requestTextContainer}>
              <Text style={styles.desc}>Commodity</Text>
              <Text style={styles.value}>{SelectedBooking.Commodity[0].name}</Text>
            </View>
            <View style={styles.requestTextContainer}>
              <Text style={styles.desc}>Start date</Text>
              <Text style={styles.value}>{convertDate(SelectedBooking.fromDate)}</Text>
            </View>
            <View style={styles.requestTextContainer}>
              <Text style={styles.desc}>End date</Text>
              <Text style={styles.value}>{convertDate(SelectedBooking.toDate)}</Text>
            </View>
            <View style={styles.requestTextContainer}>
              <Text style={styles.desc}>Total weight</Text>
              <Text style={styles.value}>{SelectedBooking.totalWeight}</Text>
            </View>
            <View style={styles.requestTextContainer}>
              <Text style={styles.desc}>Total actual weight</Text>
              <Text style={styles.value}>{SelectedBooking.totalWeight}</Text>
            </View>
            <View style={styles.requestTextContainer}>
              <Text style={styles.desc}>Total no of bags</Text>
              <Text style={styles.value}>{SelectedBooking.noOfBags}</Text>
            </View>
            <View style={styles.requestTextContainer}>
              <Text style={styles.desc}>Bag size</Text>
              <Text style={styles.value}>{SelectedBooking.bagSize}</Text>
            </View>
            <View style={styles.requestTextContainer}>
              <Text style={styles.desc}>KYC verification</Text>
              <Text style={styles.value}>{true ? 'Yes' : 'No'}</Text>
            </View>
          </View>
        )}
        <Text
          style={[
            textStyles.headingH7,
            {color: '#1C1C1C', zIndex: -5, marginVertical: 20},
          ]}>
          Select pledge
        </Text>
        <View style={styles.container}>
          <ScrollView>
            {banks.map(bank => (
              <View key={bank.id} style={styles.bankContainer}>
                {selectedPledge === bank.name ? (
                  <CustomCheckBox
                  style = {{
                    width: 24,
                    height: 24,
                    borderRadius: 4,
                    //borderWidth: 2,
                    borderColor: '#707371', // Color of the border for unchecked state
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginHorizontal: 6,
                    marginVertical: 6,
                  }}
                   value={selectedPledge===bank.name}
                    onPress={() => {
                      if(selectedPledge===bank.name){
                        setSelectedPledge("")
                      }else{
                        setSelectedPledge(bank.name)
                      }
                      
                    }}
                    //color="#0C447D"
                  />
                ) : (
                  <TouchableOpacity
                    style={styles.uncheckedBox}
                    onPress={() => setSelectedPledge(bank.name)}>
                    <View style={styles.innerUncheckedBox} />
                  </TouchableOpacity>
                )}
                <Text style={[textStyles.bodyB3, {color: '#08090A'}]}>
                  {bank.name}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
        <View style={styles.inputWrapper}>
          <CustomInputText
            PlaceHolder="Estimated loan amount"
            txt={estimatedLoanAmount}
            onTextChange={setEstimatedLoanAmount}
            keyboard="numeric"
          />
        </View>
        <CustomButton
          role="iButton"
          text="Send request"
          txtcolor="#FFFFFF"
          bgcolor="#0C447D"
          borderColor="#0C447D"
          onPress={handleSendRequest}
          disabled={!allFieldsFilled}
        />
      </ScrollView>

    </SafeAreaView>
  );
};

export default ApplyLoan;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  selectedBookingContainer: {
    backgroundColor: '#F7F7F7',
    paddingHorizontal: '2%',
    paddingVertical: '4%',
    borderRadius: 8,
    marginTop: 16,
    zIndex: -10,
  },
  container: {
    gap: 24,
    paddingHorizontal: 16,
  },
  bookingIdDropDown: {
    borderWidth: 0.5,
    width: '100%',
    borderRadius: 8,
    height: 56,
    paddingLeft: 9.5,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookingIdInnerContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 6,
  },
  commodityScrollView: {
    backgroundColor: 'white',
    width: '100%',
    zIndex: 10,
    position: 'absolute',
    top: '105%',
    // left: '4.8%',
    // height: 228,
    borderWidth: 0.5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 5, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  downArrow: {
    marginRight: 6,
  },
  container: {
    paddingHorizontal: 12,
    zIndex: -5,
  },
  bankContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  inputWrapper: {
    marginVertical: '5%',
    borderWidth: 1,
    borderRadius: 7,
    borderColor: '#707371',
    zIndex: -5,
  },
  requestContainer: {
    width: '100%',
    height: 'auto',
    alignSelf: 'center',
    // borderColor: '#C1C4C2',
    // borderWidth: 1,
    borderRadius: 8,
    paddingLeft: '5%',
    paddingTop: '5%',
    zIndex: -2,
    backgroundColor: '#F7F7F7',
    // marginTop: 24,
  },
  requestTextContainer: {
    height: height * 0.045,
    flexDirection: 'row',
  },
  desc: {
    fontFamily: 'NotoSerif-Regular',
    color: '#1C1C1C',
    fontSize: 14,
    flex: 1,
    lineHeight: 16.8,
  },
  value: {
    fontFamily: 'Poppins-SemiBold',
    color: '#1C1C1C',
    fontSize: 14,
    flex: 1,
    lineHeight: 16.8,
  },
  uncheckedBox: {
    width: 24,
    height: 24,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#707371', // Color of the border for unchecked state
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 6,
    marginVertical: 6,
  },
  innerUncheckedBox: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: 'white',
  },
});
