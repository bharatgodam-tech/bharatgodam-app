import {
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import HeaderComponent from '../../components/Header';
import CustomInputText from '../../components/CustomInputText';
//import { invoiceData } from '../../utils/dummyData';
import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
import { RootStackParamList } from '../../types/navigationTypes';
import { Booking, InvoiceApi } from '../../service/api';
import { FarmerBooking } from '../../types/entities';
import { AxiosError } from 'axios';
import { convertDate, ReadDate } from '../../utils/date';
import CustomModal from '../../components/LoadingModal';
import Toast from 'react-native-toast-message';


const { width, height } = Dimensions.get('window');

type InvoiceProps = NativeStackScreenProps<RootStackParamList, 'generateInvoice'>;



const GenerateInvoice: React.FC<InvoiceProps> = ({ navigation, route }) => {
  const { bookingId,type } = route.params;
  console.log("Booking : ", bookingId);

  const [servicecost, setServicecost] = useState('');
  const [booking, setBooking] = useState<FarmerBooking|null>(null);
  const [fumigationCharge, setFumigationCharge] = useState('');
  const [partialPay, setpartialPay] = useState('');
  const [expiryDateMonitoringChange, setExpiryDateMonitoringChange] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const handleGenerateInvoice = async () => {
    try {
      const invoice = await InvoiceApi.create_invoice({
        bookingId: bookingId || '',
        invoice_due_date: ReadDate(booking.toDate + 2),
        transportation_charge: 100,
        service_cost: parseInt(servicecost),
        grading_charge: 100,
        expirydate_charge: parseInt(expiryDateMonitoringChange),
        estimated_truck_arrival: ReadDate(booking.fromDate + 2),
      })

      Toast.show({
        type:'success',
        text1: 'Success',
        text2: 'Invoice Generated Successfully',
      })
      navigation.goBack()
    } catch (error : any) {
      console.log(error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error.response?.data.error,
      })
    }
    //navigation.navigate('printInvoice',{invoiceId:invoice_id})
  };

  const handleGenerateBill = async () => {
    try {
      const invoice = await InvoiceApi.create_bill({
        bookingId: bookingId || '',
        transportation_charge: 100,
        service_cost: parseInt(servicecost),
        grading_charge: 100,
        expirydate_charge: parseInt(expiryDateMonitoringChange),
        partial_payment: parseInt(partialPay)
      })

      Toast.show({
        type:'success',
        text1: 'Success',
        text2: 'Bill Generated Successfully',
      })
      navigation.goBack()
    } catch (error : any) {
      console.log(error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: error.response?.data.error,
      })
    }
    //navigation.navigate('printInvoice',{invoiceId:invoice_id})
  };

  const invoiceData = booking?[
    {
      key: 'Customer name',
      value: 'Raunak',
    },
    {
      key: 'Commodity',
      value: booking.Commodity[0].name,
    },
    {
      key: 'Requested capacity',
      value: booking.requestcapacity + 'MT',
    },
    {
      key: 'Start date',
      value: convertDate(booking.fromDate),
    },
    {
      key: 'End date',
      value: convertDate(booking.toDate),
    },
    {
      key: 'Storage duration',
      value: '30 days',
    },
    {
      key: 'Storage cost',
      value: '₹' + booking.total_price,
    },
    {
      key: 'Transportation charge',
      value: '₹ 100',
    },
    {
      key: 'Past payment',
      value: '₹ 2,500',
    },
    {
      key: 'Pending amount',
      value: '₹'+  booking.pending_price,
    },
  ] :[];



  useEffect(() => {
    const getdata = async () => {
      try {
        setIsLoading(true);
        const response = await Booking.get_bookings_by_booking_id(bookingId || '');
        console.log("Response : ",response);
        
        setBooking(response);
      } catch (error) {
        if (error instanceof AxiosError) {
          console.error('Error ', error?.response?.data.error);
        } else {
          throw error;
        }
      } finally {
        setIsLoading(false);
      }
    }
    getdata();
  }, [route.params])

  if (isLoading) {
    return (
      <CustomModal isVisible={isLoading} setIsVisible={setIsLoading} />
    )
  }

  return (
    <SafeAreaView style={styles.container}>
      <HeaderComponent title={type?'Update Billing':'Generate invoice'} />
      {booking&&
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flexContainer}>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled">
          <View style={styles.contentWrapper}>
            <View style={styles.bookingIdContainer}>
              <Text style={styles.bookingIdText}>Booking ID</Text>
              <Text style={styles.bookingId}>{booking.bookingId}</Text>
            </View>
            <View style={styles.invoiceContainer}>
              <View style={{ marginVertical: 12 }}>
                {invoiceData.map((invoice, index) => (
                  <View key={index} style={styles.invoiceRow}>
                    <View style={{ flex: 1, width: '100%', marginRight: 26 }}>
                      <Text style={styles.invoice}>{invoice.key}</Text>
                    </View>
                    <View style={{ flex: 1, width: '100%' }}>
                      <Text
                        style={[
                          styles.invoice,
                          { fontFamily: 'Poppins-SemiBold' },
                        ]}>
                        {invoice.value}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
            {type &&<View style={styles.inputWrapper}>
              <CustomInputText
                PlaceHolder="Partial Payment"
                txt={servicecost}
                onTextChange={setpartialPay}
                keyboard="numeric"
              />
            </View>}
            <View style={styles.inputWrapper}>
              <CustomInputText
                PlaceHolder="Service cost"
                txt={servicecost}
                onTextChange={setServicecost}
                keyboard="numeric"
              />
            </View>
            <View style={styles.inputWrapper}>
              <CustomInputText
                PlaceHolder="Fumigation charge"
                txt={fumigationCharge}
                onTextChange={setFumigationCharge}
                keyboard="numeric"
              />
            </View>
            <View style={styles.inputWrapper}>
              <CustomInputText
                PlaceHolder="Expiry date monitoring charge"
                txt={expiryDateMonitoringChange}
                onTextChange={setExpiryDateMonitoringChange}
                keyboard="numeric"
              />
            </View>

            <View style={styles.buttonModalContainer}>
              <TouchableOpacity
              onPress={()=>navigation.goBack()}
                style={[styles.reject, { borderColor: '#989E9A' }]}
                activeOpacity={0.7}>
                <Text style={[styles.rejectText, { color: '#07294B' }]}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={()=>{
                  if(type){
                    handleGenerateBill();
                  }else{
                    handleGenerateInvoice();
                  }
                }}
                style={[styles.accept, { backgroundColor: '#0C447D' }]}
                activeOpacity={0.7}>
                <Text style={[styles.acceptText, { color: '#FFFFFF' }]}>
                  {type?"Update Billing":"Generate invoice"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
}
    </SafeAreaView>
  );
};

export default GenerateInvoice;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  flexContainer: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  contentWrapper: {
    flex: 1,
    alignItems: 'center',
  },
  bookingIdContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: width / 2,
    marginBottom: 14,
  },
  bookingIdText: {
    color: '#1C1C1C',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 16,
    lineHeight: 24,
    marginVertical: 6,
  },
  bookingId: {
    color: '#1C1C1C',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    lineHeight: 19.2,
    marginVertical: 6,
  },
  invoiceContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderColor: '#C1C4C2',
    borderWidth: 1,
    width: width * 0.91,
    paddingHorizontal: 14,
    paddingVertical: 2,
    marginBottom: 18,
  },
  invoiceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginVertical: 4,
    width: '100%',
  },
  invoice: {
    color: '#1C1C1C',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 14,
    lineHeight: 16.8,
    marginVertical: 6,
  },
  inputWrapper: {
    marginVertical: '2%',
    borderWidth: 1,
    borderRadius: 7,
    zIndex: -1,
    borderColor: '#707371',
  },
  buttonModalContainer: {
    // height: '7%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width * 0.91,
    marginBottom: 20,
    marginTop: 18,
  },
  reject: {
    width: '47%',
    borderColor: '#07294B',
    borderWidth: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
  },
  rejectText: {
    fontFamily: 'Poppins-SemiBold',
    color: '#07294B',
    fontSize: 16,
  },
  accept: {
    width: '47%',
    backgroundColor: '#0C447D',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
  },
  acceptText: {
    fontFamily: 'Poppins-SemiBold',
    color: 'white',
    fontSize: 16,
  },
});