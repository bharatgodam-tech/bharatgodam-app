import React, {useEffect, useState} from 'react';
import {
  Dimensions,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {NativeStackScreenProps} from 'react-native-screens/lib/typescript/native-stack/types';
import Back from '../../assets/Back';
import Crop from '../../assets/Crop';
import LeftArrow from '../../assets/LeftArrow';
import {GradeAndDeposit, warehouseApi} from '../../service/api';
import {addDeposit} from '../../types/entities';
import {RootStackParamList} from '../../types/navigationTypes';
import {convertDate} from '../../utils/date';
import {useTranslation} from 'react-i18next';

type WithdrawalProps = NativeStackScreenProps<RootStackParamList, 'Withdrawal'>;

const height = Dimensions.get('window').height;

const Withdrawal: React.FC<WithdrawalProps> = ({navigation}) => {
  const [data, setData] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const {t} = useTranslation();
  const renderItem = (item: any) => {
    // Add safety checks for all property accesses
    const bookingId = item.bookingId || {};
    const commodityName = 
      typeof bookingId.Commodity === 'object' && 
      Array.isArray(bookingId.Commodity) && 
      bookingId.Commodity.length > 0 ? 
      bookingId.Commodity[0].name : 'Unknown Commodity';
    
    // Get warehouse name from item or bookingId.gradeDetails
    const warehouseName = item.warehouseName || 
      (bookingId.gradeDetails && bookingId.gradeDetails.warehouseName) || 
      'Unknown Warehouse';
    
    // Get total weight from item or bookingId.gradeDetails
    const totalWeight = item.totalWeight || 
      (bookingId.gradeDetails && bookingId.gradeDetails.totalWeight) || 
      bookingId.requestcapacity || 
      '0';
    
    // Log the item being rendered to help debug
    console.log(`[Withdrawal] Rendering item: ${bookingId.bookingId || 'Unknown'}, ${warehouseName}, ${commodityName}, ${totalWeight}MT`);
    
    return (
      <TouchableOpacity
        style={styles.withdrawal}
        onPress={() => handleNavigation(item)}>
        <View style={styles.withdrawalLeft}>
          <Crop />
        </View>
        <View style={styles.withdrawalCenter}>
          <Text style={styles.id}>
            {typeof bookingId === 'object' ? bookingId.bookingId || 'No ID' : 'Invalid ID'}
          </Text>
          <Text style={styles.warehouseValues}>{warehouseName}</Text>
          <View style={styles.commodityContainer}>
            <Text style={styles.warehouseValues}>
              {commodityName}{' '}
            </Text>
            <View style={styles.dot}></View>
            <Text style={styles.warehouseValues}> {totalWeight} MT</Text>
          </View>
        </View>
        <View style={styles.withdrawalRight}>
          <LeftArrow />
        </View>
      </TouchableOpacity>
    );
  };

  const handleNavigation = (item: any) => {
    console.log('Navigation item:', JSON.stringify(item, null, 2));
    
    // Use optional chaining and nullish coalescing to safely access properties
    const bookingId = item.bookingId || {};
    const commodityArray = Array.isArray(bookingId.Commodity) ? bookingId.Commodity : [];
    
    try {
      navigation.navigate('WithdrawalData', {
        data: [
          item.warehouseName || 'Unknown Warehouse',
          commodityArray.length > 0 ? commodityArray[0].name : 'Unknown Commodity',
          convertDate(bookingId.fromDate || new Date().toISOString()),
          convertDate(bookingId.toDate || new Date().toISOString()),
          (bookingId.totalWeight || '0') + ' MT',
          (bookingId.totalWeight || '0') + ' MT',
          bookingId.noOfBags || '0',
          bookingId.bagSize || 'Unknown',
        ],
        payload: {
          driverName: item.driverName || 'TN-12-9955',
          truckNumber: item.truckNumber || 'Riyaz Khan',
          commodity: commodityArray.map((c: any) => ({
            itemName: c.name || 'Unknown',
            quantity: bookingId.totalWeight || '0',
          })),
          totalBags: item.noOfBags || bookingId.noOfBags || '0',
        },
        params: {
          warehouse_id: typeof bookingId.warehouse === 'string' ? 
            bookingId.warehouse : 
            (typeof bookingId.warehouse === 'object' && bookingId.warehouse?._id) ? 
              bookingId.warehouse._id : '',
          booking_id: bookingId._id || '',
        },
      });
    } catch (navError) {
      console.error('Navigation error:', navError);
    }
  };

  useEffect(() => {
    const getData = async () => {
      setIsLoading(true);
      try {
        console.log(`[Withdrawal] Fetching data for page ${currentPage}`);
        const response = await GradeAndDeposit.get_deposit_farmer(currentPage, 10);
        
        console.log('[Withdrawal] API Response:', JSON.stringify(response, null, 2));
        
        if (!response.data || response.data.length === 0) {
          console.log('[Withdrawal] No data returned from API');
          setIsLoading(false);
          return;
        }
        
        // Log the first item to inspect its structure
        console.log('[Withdrawal] First item structure:', JSON.stringify(response.data[0], null, 2));
        
        // Get warehouse information for each booking if needed
        const processedData = await Promise.all(
          response.data.map(async (item) => {
            try {
              // If bookingId is a string, we need to fetch the full booking object
              if (typeof item.bookingId === 'string') {
                console.log(`[Withdrawal] Fetching warehouse for booking ID: ${item.bookingId}`);
                // You may need to add an API call here to get the full booking details
                // For now, we'll just pass the data as is
              }
              
              return item;
            } catch (itemError) {
              console.error('[Withdrawal] Error processing item:', itemError);
              return item;
            }
          })
        );
        
        console.log(`[Withdrawal] Processed ${processedData.length} items`);
        
  // Filter items if needed - using 'any' type to bypass TS errors
  // This should be replaced with proper typing when API response format is clarified
  const filteredData = processedData.filter((item: any) => {
    // Safely check if bookingId exists
    try {
      if (item && item.bookingId && typeof item.bookingId === 'object') {
        // Include all items even if they're withdrawn (isBookingWithdrawn=true)
        // Only exclude the specific ID we don't want to show
        return item.bookingId._id !== '668afdf206968386e060dbe2';
      } else {
        // If bookingId is not an object (e.g., it's a string ID), include it
        return true;
      }
    } catch (e) {
      console.error('[Withdrawal] Error filtering item:', e);
      return false;
    }
  });        console.log(`[Withdrawal] After filtering: ${filteredData.length} items`);
        
        if (currentPage === 1) {
          setData(filteredData);
        } else {
          setData(prevData => [...prevData, ...filteredData]);
        }
        
        // Update pagination metadata
        setTotalPages(response.meta.totalPages || 1);
      } catch (error) {
        console.error('[Withdrawal] Error fetching withdrawal data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    getData();
  }, [currentPage]);

  const handleLoadMore = () => {
    if (!isLoading && currentPage < totalPages) {
      console.log(`[Withdrawal] Loading more data, page ${currentPage + 1}`);
      setCurrentPage(prevPage => prevPage + 1);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Back />
        </TouchableOpacity>
        <Text style={styles.heading}>{t("Withdrawal")}</Text>
      </View>
      <Text style={styles.desc}>{t("IDs_scheduled")}</Text>
      {data.length > 0 ? (
        <FlatList 
          data={data} 
          renderItem={({item}) => renderItem(item)} 
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={isLoading ? <Text style={styles.loading}>{t("Loading")}...</Text> : null}
        />
      ) : (
        <View style={styles.noDataContainer}>
          {isLoading ? (
            <Text style={styles.loading}>{t("Loading")}...</Text>
          ) : (
            <Text style={styles.noData}>{t("No withdrawal data available")}</Text>
          )}
        </View>
      )}
    </SafeAreaView>
  );
};

export default Withdrawal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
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
  desc: {
    fontFamily: 'NotoSerif-Regular',
    fontSize: 14,
    color: 'black',
    paddingHorizontal: '5%',
  },
  withdrawal: {
    backgroundColor: '#F6F5EB',
    width: '90%',
    height: height * 0.15,
    padding: '5%',
    alignSelf: 'center',
    flexDirection: 'row',
    borderColor: '#E0E1E1',
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 14,
  },
  withdrawalLeft: {flex: 2.5},
  withdrawalCenter: {flex: 6.5},
  withdrawalRight: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  commodityContainer: {flexDirection: 'row'},
  dot: {
    width: 4,
    height: 4,
    backgroundColor: '#C1C4C2',
    borderRadius: 100,
    alignSelf: 'center',
  },
  id: {
    fontSize: 12,
    fontFamily: 'Poppins-SemiBold',
    color: 'black',
  },
  warehouseValues: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: 'black',
  },
  loading: {
    textAlign: 'center',
    padding: 10,
    fontFamily: 'Poppins-Regular',
    color: 'black',
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noData: {
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: '#707371',
    textAlign: 'center',
  },
});
