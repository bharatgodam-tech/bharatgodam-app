import React, {FC, useEffect, useState} from 'react';
import {
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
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
import {warehouseApi} from '../../service/api';
import {RootStackParamList} from '../../types/navigationTypes';
import {formatDate} from '../../utils/date';
import { useTranslation } from 'react-i18next';
const {width, height} = Dimensions.get('window');

interface BookingPaymentDetail {
  name: string;
  price: string;
}
type InvoiceProps = NativeStackScreenProps<RootStackParamList, 'printBill'>;

const Bill: FC<InvoiceProps> = ({navigation, route}) => {
  const {t} = useTranslation();
  const {Bill} = route.params;

  console.log('Invoice : ', Bill?.bookingId.warehouse);
  const [invoiceData, setInvoice] = useState(Bill);
  const [warehouse, setWarehouse] = useState(null);
  useEffect(() => {
    const getData = async () => {
      const res = await warehouseApi.getWarehouseById(
        Bill?.bookingId?.warehouse,
      );
      setWarehouse(res);
    };

    getData();
  }, [route.params]);

  const handleDownloadPDF = async (): Promise<void> => {
    try {
      Alert.alert('Generating PDF', 'Please wait while we generate your bill PDF...');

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
                <h1>Bill #${invoiceData?._id}</h1>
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
                          <td>₹${booking.price}</td>
                        </tr>
                      `,
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>

              <div class="payment-summary">
                <p class="total"><strong>Total Paid:</strong> ₹${
                  invoiceData?.bookingId.total_price || 0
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
        fileName: `Bill_${invoiceData?._id || 'Unknown'}`,
        directory: Platform.OS === 'android' ? 'Downloads' : 'Documents',
      };

      const file = await RNHTMLtoPDF.convert(options);
      console.log('PDF generated at:', file.filePath);

      // Handle platform-specific file access
      if (Platform.OS === 'ios') {
        // For iOS, use Share to make the PDF accessible
        const shareOptions = {
          title: `Bill_${invoiceData?._id || 'Unknown'}.pdf`,
          url: `file://${file.filePath}`,
          type: 'application/pdf',
        };

        try {
          await Share.open(shareOptions);
          Alert.alert(
            'PDF Generated Successfully!',
            'Your bill PDF has been generated and is ready to share or save.',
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
            const newPath = `${RNFS.DocumentDirectoryPath}/Bill_${invoiceData?._id || 'Unknown'}.pdf`;
            await RNFS.moveFile(file.filePath, newPath);
            Alert.alert(
              'PDF Saved to Documents',
              'Your bill PDF has been saved to the Documents folder in the Files app.',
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
          'Your bill has been saved to the Downloads folder.',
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
  };

  const bookingPaymentDetails: BookingPaymentDetail[] = invoiceData
    ? [
        {
          name: `${t("Storage cost")}: 30 ${t("days")} (April 21 - May 21) ${t("for")} ${invoiceData?.bookingId.requestcapacity} MT / ${invoiceData?.bookingId.noOfbags} (${invoiceData?.bookingId.bagSize})`,
          price: invoiceData?.bookingId.total_price.toString(),
        },
        {
          name: `${t("Transportation charge for 30 km")}`,
          price: invoiceData?.transportation_charge || 100,
        },
        {
          name: t("Service cost"),
          price: invoiceData?.service_cost || 100,
        },
        {
          name: t("Fumigation/grading charges"),
          price:
            invoiceData?.grading_charge || invoiceData?.fumigation_cost || 100,
        },
        {
          name: t("Expiry date monitoring charges"),
          price:
            invoiceData?.expirydate_charge ||
            invoiceData?.expiry_date_monitoring_charge ||
            100,
        },
        {
          name: t("Past amount"),
          price:
            invoiceData?.bookingId.total_price - invoiceData?.pending_payment ||
            invoiceData?.bookingId.total_price -
              invoiceData?.bookingId.pending_price ||
            '',
        },
        {
          name: t("Pending amount"),
          price:
            invoiceData?.pending_payment ||
            invoiceData?.bookingId?.pending_price ||
            '',
        },
      ]
    : [];

  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderComponent title={t("Bill")} />
      {invoiceData && (
        <ScrollView>
          <View style={styles.container}>
            <View style={styles.invoiceContainer}>
              <View style={styles.rowSpaceBetween}>
                <View>
                  <Text style={styles.sectionTitle}>
                    {t("Bill")} {invoiceData?.invoice_no}
                  </Text>
                  <Text style={styles.regularText}>
                    {t("Billing date")}: {formatDate(invoiceData?.updatedAt)}
                  </Text>
                </View>
                <Image source={{uri: warehouse?.logo}} style={styles.image} />
              </View>
              <View style={styles.addressContainer}>
                <Text style={styles.header5}>{t("From")}</Text>
                <Text style={styles.regularText}>
                  {`Raunak, Gujarat-388001 \nIndia \n+91 9082994158 \n${invoiceData.User.email}`}
                </Text>
              </View>
              <View style={styles.addressContainer}>
                <Text style={styles.header5}>{t("Bill to")}</Text>
                <Text style={styles.regularText}>
                  {'Preshika Kumar \nresho1767@gmail.com \n+91 866379999'}
                </Text>
              </View>
              <View style={styles.bookingDetailsHeader}>
                <Text style={styles.header3}>{t("Booking payment details")}</Text>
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
                  <Text style={styles.header3}>{t("Partial paid")}</Text>
                  <Text style={styles.header3}>
                    {' '}
                    ₹{' '}
                    {invoiceData?.partial_payment ||
                      invoiceData?.bookingId.total_price ||
                      0 + 400}{' '}
                  </Text>
                </View>
              </View>
              <View style={styles.additionalInfoContainer}>
                <View style={styles.twoColRow}>
                  <Text style={styles.additionalInfoLabel}>{t("Tracking ID")}</Text>
                  <Text style={styles.additionalInfoValue}>
                    {invoiceData?.trackingid}
                  </Text>
                </View>
              </View>
            </View>
            <CustomButton
              role="iButton"
              text={t("Download PDF")}
              txtcolor="#FFFFFF"
              bgcolor="#0C447D"
              borderColor="#0C447D"
              onPress={handleDownloadPDF}
            />
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default Bill;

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
    fontSize: 18,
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
    fontSize: 16.5,
    lineHeight: 21.6,
    fontFamily: 'Poppins-SemiBold',
  },
  header5: {
    color: '#1C1C1C',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 13,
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
});
