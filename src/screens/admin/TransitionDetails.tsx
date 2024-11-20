import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Modal,
    TextInput,
    Dimensions,
    Image,
    SafeAreaView,
  } from 'react-native';
  import React, { useEffect, useState, useCallback } from 'react';
  import Table from '../../components/Admin_Table';
  import HomeHeader from '../../components/HomeHeader';
  import HomeMenu from '../../components/HomeMenu';
  import HomeNotification from '../../components/HomeNotification';
  import Sort from '../../assets/Sort';
  import Searching from '../../assets/Searching';
  import { ScrollView } from 'react-native-gesture-handler';
  import NavBar from '../../components/NavBar';
  import Next from '../../assets/Next';
  import Prev from '../../assets/Prev';
  import { convertDate, formatDate, ReadDate } from '../../utils/date';
  import { Booking, api, authApi, getallusers, verifyKYC } from '../../service/api';
  import { NativeStackScreenProps } from 'react-native-screens/lib/typescript/native-stack/types';
  import { RootStackParamList } from '../../types/navigationTypes';
  import { ActivityIndicator } from 'react-native-paper';
  import CustomModal from '../../components/LoadingModal';
  import textStyles from '../../components/textStyles';
  import Dropdown_btn from '../../components/Dropdown_btn';
  import Toast from 'react-native-toast-message';
  import RNPrint from 'react-native-print';
import { getwarehousename } from '../../utils/api';
  
  
  const height = Dimensions.get('window').height;
  
  const Transition_Table = ({ route }) => {
    //const { variant } = route.params;
    const [menu, setMenu] = useState<boolean>(false);
    const [notification, setNotification] = useState<boolean>(false);
    const [search, setSearch] = useState('');
    const [toggleSort, setToggleSort] = useState(false);
    const [back, setBack] = useState(false);
    const [front, setFront] = useState(true);
    const [min, setMin] = useState(0);
    const [max, setMax] = useState(10);
    const [reload, setReload] = useState(true);
    const [loading, setLoading] = useState(true);
    //const SortcontainerHeight = variant === 'accepted' ? '650%' : '850%';
  
    let heading = [
      'Warehouse',
      'Deposit Date',
      'Slot No.',
      'Withdrawal ID',
      'Total Weight',
      'Withdrawal Date',
      'Commodity',
    ];
    // if (variant === 'accepted') {
    //   heading.pop();
    //   heading = ['Booking ID', ...heading];
    // }
  
    const [Staticdata, setStaticData] = useState<(string | boolean)[][]>([]);
    const [data, setData] = useState<(string | boolean)[][]>([]);
    const handleMenu = () => {
      setMenu(!menu);
    };
    const handleNotification = () => {
      setNotification(!notification);
    };
    // handle search logic here
  
  
    const handleSelect = async (option: string,userId : string) => {
      if(option==='Verify'){
        try{
          const res = await verifyKYC(userId);
          Toast.show({
            type:'success',
            text1: 'Success',
            text2: 'KYC verified successfully',
          })
          getData();
        }catch(error : any){
            Toast.show({
              type: 'error',
              text1: 'Oops!',
              text2: error.response.data.error||'An error occurred while verifying KYC',
            })
        }
        
      }else{
        console.log('option');
        console.log('userId');
      }
    }

    const escapeHtml = (str: string): string => {
      return str.replace(/[&<>"']/g, (char) => {
        const map: Record<string, string> = {
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#039;',
        };
        return map[char] || char;
      });
    };
    
    const generateHTML = (headings: string[], data: any[][]): string => {
      const tableHead = `<tr>${headings.map(head => `<th>${head}</th>`).join('')}</tr>`;
    
      const tableRows = data
        .map(row => 
          `<tr>${row.map(cell => 
            `<td style="border: 1px solid #ddd; padding: 8px;">${escapeHtml(formatCell(cell))}</td>`).join('')}
          </tr>`
        )
        .join('');
    
      return `
        <html>
          <head>
            <style>
              table {
                width: 100%;
                border-collapse: collapse;
                margin: 20px 0;
                font-size: 18px;
                text-align: left;
              }
              th, td {
                border: 1px solid #ddd;
                padding: 8px;
              }
              th {
                background-color: #f4f4f4;
              }
            </style>
          </head>
          <body>
            <h1>Transition Data</h1>
            <table>
              ${tableHead}
              ${tableRows}
            </table>
          </body>
        </html>
      `;
    };
    
    
    const formatCell = (cell: any): string => {
      if (cell === null || cell === undefined) return ''; 
      if (typeof cell === 'object') {
        if (cell._id) return cell._id.toString(); 
        return JSON.stringify(cell); 
      }
      return cell.toString();
    };
    
    
  
    const printTable = async (headings: string[], data: any[][]): Promise<void> => {
      try {
        const cleanedData = data.map(row => 
          row.map(cell => 
            (typeof cell === 'object' && cell !== null ? (cell._id ? cell._id.toString() : JSON.stringify(cell)) : cell)
          )
        );
    
        const htmlContent = generateHTML(headings, cleanedData);
    
        await RNPrint.print({ html: htmlContent });
    
      } catch (error) {
        console.error('Error printing table:', error);
      }
    };
    
    
  
  
  
    const handleNext = () => {
      if (max + 10 > Staticdata.length) {
        if (max + 1 <= Staticdata.length) {
          setMin(max);
          setMax(max + (Staticdata.length % 10));
          setFront(false);
          setBack(true);
          setData(Staticdata.slice(max, max + (Staticdata.length % 10)));
          return;
        }
        return;
      }
      if (max + 10 === Staticdata.length) {
        setMin(max);
        setMax(max + 10);
        setFront(false);
        setBack(true);
        setData(Staticdata.slice(max, max + 10));
        return;
      }
      setMin(max);
      setMax(max + 10);
      setBack(true);
      setFront(true);
      setData(Staticdata.slice(max, max + 10));
    };
    const handlePrev = () => {
  
  
      if (max % 10 > 1) {
        setMax(max - (max % 10));
        setMin(min - 10);
        setData(Staticdata.slice(min - 10, max - (max % 10)));
        setBack(true);
        setFront(true);
        return;
      }
      if (min - 10 === 0) {
        setMax(max - 10);
        setMin(min - 10);
        setData(Staticdata.slice(min - 10, max - 10));
        setBack(false);
        setFront(true);
        return;
      }
  
      setMax(max - 10);
      setMin(min - 10);
      setData(Staticdata.slice(min - 10, max - 10));
    };
    // const renderDropdownOptions = (option: string) => {
    //   return (
    //     <TouchableOpacity
    //       style={styles.dropDownOptions}
    //       onPress={() => handleSort(option)}>
    //       <Text style={styles.dropDownText}>{option}</Text>
    //     </TouchableOpacity>
    //   );
    // };
    const getData = async () => {
      try {
        setLoading(true);
        let temp = await getallusers();
        const temp1 = await api.get('/api/admin/get-all-bookings');
        
        temp = temp.filter((item) => item.role !== 'manager' && item.role !== 'admin');
        const tempy = [];
    
        console.log('temp1', temp1)

        for (const item of temp1.data.data.filter(item => item.status !== "Expired" && item.isBookingWithdrawn)) {
          const withdrawalID = item?.gradeDetails?._id ? item.gradeDetails._id.toString() : "Invalid ID";
          console.log("Withdrawal ID before processing:", withdrawalID);
    
          if (withdrawalID === "Invalid ID") {
            console.log(`Invalid Withdrawal ID for item with _id: ${item?._id}`);
          } else {
            console.log(`Valid Withdrawal ID: ${withdrawalID}`)
          }
    
          const warehouseName = await getwarehousename(item?.warehouse);
    
          const data = [
            warehouseName,
            formatDate(item?.gradeDetails?.depositDate),
            item?.gradeDetails?.slotNumber,
            withdrawalID,
            item.totalWeight,
            formatDate(item?.gradeDetails?.createdAt),
            item.Commodity[0].name,
            item._id?.toString(),
          ];
    
          if (withdrawalID !== "Invalid ID") {
            console.log("Adding valid data to temp:", ); //data
            tempy.push(data);
          } else {
            console.log(`Skipping item with invalid Withdrawal ID: ${item?.gradeDetails?._id}`);
          }
        }
    
        const max = tempy.length >= 10 ? 10 : tempy.length;
        console.log(`Final data array length: ${tempy.length}`);
        setFront(tempy.length >= 10);
        setMax(max);
        setMin(0);
        setStaticData(tempy);
        setData(tempy.slice(0, max));
        setReload(false);
      } catch (error) {
        console.error("Error in getData:", error);
      } finally {
        setLoading(false);
      }
    };
    
    
    
    
    
  
    useEffect(() => {
      getData();
      //setTimeout(getData(variant), 500);
    }, [route.params]);
  
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={{ alignItems: 'center' }}>
          <HomeHeader
            menuCallBack={handleMenu}
            notificationCallBack={handleNotification}
          />
          <View style={styles.rowContainer}>
            <Text style={styles.heading}>Admin Panel</Text>
            <TouchableOpacity style={styles.sortContainer} onPress={() => printTable(heading, Staticdata as string[][])}>
              <Text style={[textStyles.headingH6_5, { color: 'white' }]}>Download</Text>
            </TouchableOpacity>
          </View>
  
          <View style={styles.userKycContainer}>
            <Text style={textStyles.headingH6_5}>Transition Details</Text>
          </View>
          <CustomModal isVisible={loading} setIsVisible={setLoading} />
          <Table
            height={height}
            heading={heading}
            data={data}
            //componentIndexes={[0, 3, 4, 5, 6, 7]}
          //action={true}
          />
  
          <View style={styles.navigationContainer}>
            <TouchableOpacity
              style={[
                {
                  backgroundColor: back ? '#0C447D' : '#E0E1E1',
                },
                styles.navButton,
              ]}
              disabled={!back}
              onPress={handlePrev}>
              <Prev color={back && 'white'} />
            </TouchableOpacity>
            <Text style={styles.navText}>
              Showing {min + 1} to {max} of {Staticdata.length}
            </Text>
            <TouchableOpacity
              style={[
                {
                  backgroundColor: front ? '#0C447D' : '#E0E1E1',
                },
                styles.navButton,
              ]}
              disabled={!front}
              onPress={handleNext}>
              <Next color={!front && '#C1C4C2'} />
            </TouchableOpacity>
          </View>
          <Modal visible={menu} transparent={true}>
            <HomeMenu exitCallBack={handleMenu} />
          </Modal>
          <Modal visible={notification} transparent={true}>
            <HomeNotification
              exitCallBack={handleNotification}
            //Notification={[]}
            />
          </Modal>
        </ScrollView>
      </SafeAreaView>
    );
  };
  
  export default Transition_Table;
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: 'white',
    },
    heading: {
      fontFamily: 'Poppins-SemiBold',
      color: 'black',
      fontSize: 20,
    },
    rowContainer: {
      flexDirection: 'row',
      width: '90%',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginVertical: 10,
      marginBottom:14
    },
    userKycContainer: {
      width: '90%',
      marginTop: 10,
      marginBottom:16,
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    filterContainer: {
      height: height * 0.06,
      width: '90%',
      marginVertical: 14,
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    searchContainer: {
      //width: '40%',
      height: '100%',
      //borderWidth: 1,
      borderColor: '#707371',
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    },
  
    sortContainer: {
      width: '40%',
      height: 40,
      borderWidth: 1,
      borderColor: '#707371',
      backgroundColor: 'rgba(12, 68, 125, 1)',
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    },
    navigationContainer: {
      width: '90%',
      height: height * 0.15,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    navButton: {
      width: 40,
      aspectRatio: 1,
      borderRadius: 100,
      alignItems: 'center',
      justifyContent: 'center',
    },
    navText: {
      flexGrow: 1,
      textAlign: 'center',
      color: 'black',
    },
  
  });