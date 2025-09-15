import React, {FC, useEffect, useState} from 'react';
import {
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
  Platform,
} from 'react-native';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import RNPrint from 'react-native-print';
import {NativeStackScreenProps} from 'react-native-screens/lib/typescript/native-stack/types';
import CustomButton from '../../components/CustomButton';
import HeaderComponent from '../../components/Header';
import {InvoiceApi, warehouseApi} from '../../service/api';
import {RootStackParamList} from '../../types/navigationTypes';
import {formatDate} from '../../utils/date';
const {width, height} = Dimensions.get('window');

// These logs should appear as soon as the file is imported
console.log('==== INVOICE SCREEN LOADED ====');
console.log('Current timestamp:', new Date().toISOString());

  // Helper function for logging (no alert)
const logData = (title: string, data: any) => {
  const message = typeof data === 'object' ? JSON.stringify(data, null, 2) : String(data);
  console.log(`${title}:`, message);
};interface BookingPaymentDetail {
  name: string;
  price: string;
}
type InvoiceProps = NativeStackScreenProps<RootStackParamList, 'printInvoice'>;

const Invoice: FC<InvoiceProps> = ({navigation, route}) => {
  console.log('=== INVOICE COMPONENT RENDERING ===');
  
  // Check if route and params exist
  if (!route) {
    console.error('Route object is undefined');
    return <Text>Error: Navigation route is missing</Text>;
  }
  
  if (!route.params) {
    console.error('Route params are undefined');
    return <Text>Error: Navigation params are missing</Text>;
  }
  
  const {invoice} = route.params;
  console.log('Invoice route param:', invoice);
  console.log('Invoice type:', typeof invoice);
  console.log('Invoice value:', JSON.stringify(invoice, null, 2));
  
  const [invoiceData, setInvoice] = useState<any>(null);
  const [warehouse, setWarehouse] = useState<any>(null);

  useEffect(() => {
    const getdata = async () => {
      console.log('Fetching invoice data for invoice ID:', invoice);
      
      // Show a loading alert
      Alert.alert('Loading Invoice', `Attempting to load invoice: ${typeof invoice === 'string' ? invoice : JSON.stringify(invoice)}`);
      
      try {
        // Get the invoice ID - it might be the full object or just the ID string
        let invoiceId = '';
        if (typeof invoice === 'string') {
          invoiceId = invoice;
        } else if (invoice && typeof invoice === 'object') {
          // If it's an object, use the _id property
          invoiceId = invoice._id || '';
        }
        
        console.log('Using invoice ID for API call:', invoiceId);
        
        if (!invoiceId) {
          const errorMsg = 'No valid invoice ID found';
          console.error(errorMsg);
          Alert.alert('Error', errorMsg);
          return;
        }
        
        // Try the new API endpoint first
        try {
          console.log('Trying to fetch from /api/invoice/fetch-all endpoint');
          const allInvoices = await InvoiceApi.get_all_invoice();
          console.log('All invoices response count:', allInvoices?.length || 0);
          
          // Log the response data (no more alerts)
          console.log('All Invoices API Response:', {
            count: allInvoices?.length || 0,
            firstInvoice: allInvoices && allInvoices.length > 0 ? allInvoices[0] : null
          });
          
          if (allInvoices && allInvoices.length > 0) {
            // Find the matching invoice by ID
            const matchedInvoice = allInvoices.find(inv => inv._id === invoiceId);
            if (matchedInvoice) {
              console.log('Found matching invoice in fetch-all response:', JSON.stringify(matchedInvoice, null, 2));
              
              setInvoice(matchedInvoice);
              
              // Fetch warehouse details if warehouse ID is available
              if (matchedInvoice.bookingId?.warehouse) {
                console.log('Fetching warehouse data for ID:', matchedInvoice.bookingId.warehouse);
                const warehouseData = await warehouseApi.getWarehouseById(
                  String(matchedInvoice.bookingId.warehouse || ''),
                );
                console.log('Warehouse API Response:', JSON.stringify(warehouseData, null, 2));
                setWarehouse(warehouseData);
              } else {
                console.error('No warehouse ID found in the matched invoice');
                Alert.alert('Warning', 'No warehouse ID found in the invoice data');
              }
              return;
            } else {
              console.log('Invoice not found in fetch-all response, trying fallback endpoint');
              Alert.alert('Not Found', `Invoice ID ${invoiceId} not found in the fetch-all response. Trying fallback.`);
            }
          } else {
            console.log('No invoices returned from fetch-all endpoint, trying fallback');
            Alert.alert('No Data', 'No invoices returned from fetch-all endpoint. Trying fallback.');
          }
        } catch (newApiError) {
          console.error('Error fetching from new API endpoint:', newApiError);
          console.log('Falling back to original endpoint');
          Alert.alert('API Error', `Error with new endpoint: ${newApiError}. Trying fallback.`);
        }
        
        // Fallback to original endpoint
        try {
          console.log('Fetching from fallback endpoint with ID:', invoiceId);
          const response = await InvoiceApi.get_invoice_by_invoice_id(invoiceId);
          console.log('Invoice API Response (fallback):', JSON.stringify(response, null, 2));
          
          console.log('Fallback API Response:', {
            count: response?.length || 0,
            firstInvoice: response && response.length > 0 ? response[0] : null
          });
          
          if (!response || response.length === 0) {
            const errorMsg = 'No invoice data returned from API';
            console.error(errorMsg);
            Alert.alert('Error', errorMsg);
            return;
          }

          // Check if bookingId exists in the response
          if (!response[0]?.bookingId) {
            const errorMsg = 'Invoice response missing bookingId';
            console.error(errorMsg, response[0]);
            Alert.alert('Error', errorMsg);
            return;
          }

          console.log('Fetching warehouse data for ID:', response[0]?.bookingId?.warehouse);
          const warehouse = await warehouseApi.getWarehouseById(
            String(response[0]?.bookingId?.warehouse || ''),
          );
          console.log('Warehouse API Response:', JSON.stringify(warehouse, null, 2));
          
          console.log('Setting invoice data:', response[0]);
          setInvoice(response[0]);
          setWarehouse(warehouse);
          
          // Confirm data was set
          Alert.alert('Success', 'Invoice data successfully loaded');
        } catch (fallbackError) {
          console.error('Error fetching from fallback endpoint:', fallbackError);
          Alert.alert('Fallback Error', `Error with fallback endpoint: ${fallbackError}`);
        }
      } catch (error) {
        console.error('Error fetching invoice data:', error);
        Alert.alert('Error', `Failed to fetch invoice data: ${error}`);
      }
    };
    getdata();
  }, [route.params]);

  const bookingPaymentDetails: BookingPaymentDetail[] = invoiceData
    ? [
        {
          name: `Storage cost : 30 days (April 21 - May 21) for ${invoiceData?.bookingId?.requestcapacity || '0'} MT / ${invoiceData?.bookingId?.noOfBags || '0'} (${invoiceData?.bookingId?.bagSize || 'unknown'})`,
          price: invoiceData?.bookingId?.total_price ? `₹${invoiceData.bookingId.total_price}` : '₹0',
        },
        // {
        //   name: 'Transportation charge for 30 km',
        //   price: '₹ ' + invoiceData?.transportation_charge,
        // },
        {
          name: 'Service cost',
          price: `₹${invoiceData?.service_cost || 0}`,
        },
        {
          name: 'Fumigation/grading charges',
          price: `₹${invoiceData?.fumigation_cost || invoiceData?.grading_charge || 0}`,
        },
        {
          name: 'Expiry date monitoring changes',
          price: `₹${invoiceData?.expiry_date_monitoring_charge || invoiceData?.expirydate_charge || 0}`,
        },
      ]
    : [];

  const handleDownloadPDF = async (): Promise<void> => {
    try {
      Alert.alert('Generating PDF', 'Please wait while we generate your invoice PDF...');

      const html = `
        <html>
          <head>
            <style>
              body {
                font-family: 'Arial', sans-serif;
                padding: 20px;
                margin: 0;
                background-color: #f4f4f4;
              }
              .container {
                background-color: white;
                padding: 20px;
                border-radius: 8px;
                box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                max-width: 800px;
                margin: 40px auto;
              }
              h1, h2 {
                margin: 0 0 10px;
                color: #333;
                text-align: center;
              }
              p {
                font-size: 14px;
                line-height: 1.6;
                margin: 5px 0;
                color: #555;
              }
              .invoice-header {
                text-align: center;
                margin-bottom: 20px;
              }
              .invoice-details {
                margin-bottom: 30px;
              }
              table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 10px;
              }
              th, td {
                padding: 12px;
                text-align: left;
                border-bottom: 1px solid #ddd;
              }
              th {
                background-color: #f8f8f8;
                font-weight: bold;
              }
              .payment-summary {
                margin-top: 20px;
              }
              .total {
                font-weight: bold;
                font-size: 16px;
                color: #333;
              }
              .footer-note {
                margin-top: 20px;
                font-style: italic;
                color: #777;
                text-align: center;
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="invoice-header">
                <h1>Invoice #${invoiceData?.invoice_no}</h1>
                <p><strong>Date:</strong> ${formatDate(
                  invoiceData?.updatedAt,
                )}</p>
                <p><strong>From:</strong> Raunak, Gujarat-388001, India</p>
                <p><strong>Bill to:</strong> Preshika Kumar</p>
              </div>

              <div class="invoice-details">
                <h2>Booking Payment Details</h2>
                <table>
                  <thead>
                    <tr>
                      <th>Service</th>
                      <th>Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${bookingPaymentDetails
                      .map(
                        booking => `
                        <tr>
                          <td>${booking.name}</td>
                          <td>${booking.price}</td>
                        </tr>
                      `,
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>

              <div class="payment-summary">
                <p class="total"><strong>Total Paid:</strong> ₹${
                  invoiceData?.bookingId?.total_price || 0
                }</p>

              </div>

              <p class="footer-note">Thank you for your business!</p>
            </div>
          </body>
        </html>
      `;

      // Generate PDF from HTML
      const options = {
        html,
        fileName: `Invoice_${invoiceData?.invoice_no || 'Unknown'}`,
        directory: Platform.OS === 'android' ? 'Downloads' : 'Documents',
      };

      const file = await RNHTMLtoPDF.convert(options);
      console.log('PDF generated at:', file.filePath);

      // Handle platform-specific file access
      if (Platform.OS === 'ios') {
        // For iOS, use Share to make the PDF accessible
        const shareOptions = {
          title: `Invoice_${invoiceData?.invoice_no || 'Unknown'}.pdf`,
          url: `file://${file.filePath}`,
          type: 'application/pdf',
        };

        try {
          await Share.open(shareOptions);
          Alert.alert(
            'PDF Generated Successfully!',
            'Your invoice PDF has been generated and is ready to share or save.',
            [
              {
                text: 'OK',
                style: 'default',
              },
            ]
          );
        } catch (shareError) {
          console.error('Error sharing PDF:', shareError);
          // Fallback: move to documents directory and inform user
          if (file.filePath) {
            const newPath = `${RNFS.DocumentDirectoryPath}/Invoice_${invoiceData?.invoice_no || 'Unknown'}.pdf`;
            await RNFS.moveFile(file.filePath, newPath);
            Alert.alert(
              'PDF Saved to Documents',
              'Your invoice PDF has been saved to the Documents folder in the Files app.',
              [
                {
                  text: 'OK',
                  style: 'default',
                },
              ]
            );
          } else {
            Alert.alert(
              'Error',
              'Unable to save PDF file.',
              [
                {
                  text: 'OK',
                  style: 'default',
                },
              ]
            );
          }
        }
      } else {
        // For Android, file is already saved to Downloads folder
        Alert.alert(
          'PDF Downloaded Successfully!',
          'Your invoice has been saved to the Downloads folder.',
          [
            {
              text: 'OK',
              style: 'default',
            },
          ]
        );
      }

    } catch (error) {
      console.error('Error generating PDF:', error);
      Alert.alert(
        'Download Failed',
        'There was an error generating your PDF. Please try again.',
        [
          {
            text: 'OK',
            style: 'default',
          },
        ]
      );
    }
  };  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderComponent title="Invoice" />
      
      {invoiceData ? (
        <ScrollView>
          <View style={styles.container}>
            <View style={styles.invoiceContainer}>
              <View style={styles.rowSpaceBetween}>
                <View>
                  <Text style={styles.sectionTitle}>
                    INVOICE {invoiceData?.invoice_no}
                  </Text>
                  <Text style={styles.regularText}>
                    Invoice date: {formatDate(invoiceData?.updatedAt)}
                  </Text>
                </View>
                <Image source={{uri: warehouse?.logo}} style={styles.image} />
              </View>
              <View style={styles.addressContainer}>
                <Text style={styles.header5}>From</Text>
                <Text style={styles.regularText}>
                  {`Raunak, Gujarat-388001 \nIndia \n+91 9082994158 \nbharatgodam.techsolutions@gmail.com`}
                </Text>
              </View>
              <View style={styles.addressContainer}>
                <Text style={styles.header5}>Bill to</Text>
                <Text style={styles.regularText}>
                  {'Preshika Kumar \nresho1767@gmail.com \n+91 866379999'}
                </Text>
              </View>
              <View style={styles.bookingDetailsHeader}>
                <Text style={styles.header3}>Booking payment details</Text>
              </View>
              <View style={styles.paymentDetailsContainer}>
                {bookingPaymentDetails.map((booking, index) => (
                  <View key={index} style={styles.paymentDetailRow}>
                    <View style={styles.paymentDetailName}>
                      <Text style={styles.paymentDetailText}>
                        {booking.name}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.paymentDetailPrice}>
                        {booking.price}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
              <View style={styles.separatorLine} />
              <View style={styles.totalPaidContainer}>
                <View style={styles.twoColRow}>
                  <Text style={styles.header3}>Total paid</Text>
                  <Text style={styles.header3}>
                    {' '}
                    ₹ {invoiceData?.bookingId?.total_price || 0}{' '}
                  </Text>
                </View>
              </View>
              <View style={styles.additionalInfoContainer}>
                <View style={styles.twoColRow}>
                  <Text style={styles.additionalInfoLabel}>Tracking ID</Text>
                  <Text style={styles.additionalInfoValue}>
                    {invoiceData?.trackingid || invoiceData?.bookingId?.bookingId || 'N/A'}
                  </Text>
                </View>
              </View>
            </View>
            <CustomButton
              role="iButton"
              text="Download PDF"
              txtcolor="#FFFFFF"
              bgcolor="#0C447D"
              borderColor="#0C447D"
              onPress={handleDownloadPDF}
            />
          </View>
        </ScrollView>
      ) : (
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>No invoice data available</Text>
          <Text style={styles.noDataSubtext}>Invoice ID: {String(invoice)}</Text>
        </View>
      )}
    </SafeAreaView>
  );
};

export default Invoice;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    alignItems: 'center',
  },
  invoiceContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderColor: '#C1C4C2',
    borderWidth: 1,
    width: width * 0.91,
    paddingHorizontal: 14,
    paddingVertical: 32,
    marginBottom: 32,
  },
  rowSpaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: '#1C1C1C',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
    lineHeight: 24,
    marginVertical: 6,
  },
  regularText: {
    color: '#1C1C1C',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 12,
    lineHeight: 18,
  },
  header3: {
    color: '#1C1C1C',
    fontSize: 18,
    lineHeight: 21.6,
    fontFamily: 'Poppins-SemiBold',
  },
  header5: {
    color: '#1C1C1C',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    lineHeight: 16.8,
    marginVertical: 6,
  },
  twoColRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  separatorLine: {
    width: '100%',
    borderColor: '#E0E1E1',
    borderWidth: 1,
    marginVertical: 16,
  },
  paymentDetailsContainer: {
    marginVertical: 12,
  },
  paymentDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  paymentDetailName: {
    flex: 1,
    marginRight: 10,
  },
  header: {
    height: '10%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '3%',
    marginBottom: 24,
  },
  heading: {
    color: 'black',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
    flexGrow: 1,
    textAlign: 'center',
  },
  paymentDetailText: {
    color: '#1C1C1C',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 14,
    lineHeight: 21,
    marginVertical: 6,
  },
  paymentDetailPrice: {
    color: '#1C1C1C',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    lineHeight: 16.8,
    marginVertical: 6,
  },
  totalPaidContainer: {
    marginVertical: 8,
  },
  additionalInfoContainer: {
    marginTop: 28,
  },
  additionalInfoLabel: {
    color: '#1C1C1C',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 14,
    lineHeight: 21,
  },
  additionalInfoValue: {
    color: '#1C1C1C',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    lineHeight: 22,
  },
  image: {
    width: 106,
    height: 70,
  },
  addressContainer: {
    marginVertical: 12,
  },
  bookingDetailsHeader: {
    marginTop: 32,
    marginBottom: 12,
    alignItems: 'center',
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  noDataText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: '#1C1C1C',
    marginBottom: 10,
  },
  noDataSubtext: {
    fontFamily: 'NotoSerif-Regular',
    fontSize: 14,
    color: '#707371',
    textAlign: 'center',
  },
});
