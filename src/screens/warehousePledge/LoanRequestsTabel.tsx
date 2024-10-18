import {
  Dimensions,
  FlatList,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import HeaderComponent from '../../components/Header';
import Searching from '../../assets/Searching';
import {getLoanRequests} from '../../service/api';

const height = Dimensions.get('window').height;

const LoanRequestsTabel = () => {
  const [search, setSearch] = useState('');
  const [data, setData] = useState<(string | boolean)[][]>([]);

  const fetchLoanRequests = async () => {
    try {
      const response = await getLoanRequests();
      console.log(
        '🚀 ~ fetchLoanRequests:',
        JSON.stringify(response.data, null, 2),
      );
      setData(response.data);
    } catch (error) {
      console.log('🚀 ~ fetchLoanRequests ~ error:', error);
    }
  };

  useEffect(() => {
    fetchLoanRequests();
  }, []);

  const formatDate = (dateNumber: number) => {
    const dateString = dateNumber.toString();
    const year = dateString.substring(0, 4);
    const month = dateString.substring(4, 6);
    const day = dateString.substring(6, 8);
    return `${day}-${month}-${year}`;
  };
  const renderItem = ({item}: {item: any}) => (
    <View style={styles.row}>
      <View style={styles.cellContainer}>
        <Text style={styles.cell}>{item.Name}</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.cell}>{item.warehouseName}</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.cell}>{item.warehouseId}</Text>
      </View>
      <View style={styles.cellContainer}>
        <View style={styles.commotityContainer}>
          <Text style={styles.cell}>{item.commodity}</Text>
        </View>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.cell}>{formatDate(item.startDate)}</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.cell}>{formatDate(item.endDate)}</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.cell}>{item.totalWeight} MT</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.cell}>{item.noOfBags}</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.cell}>{item.bagSize}</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.cell}>₹ {item.loanAmount.toLocaleString()}</Text>
      </View>
      <View
        style={[
          styles.statusBadge,
          item.status.isLoanApproved ? styles.accepted : styles.rejected,
        ]}>
        <Text style={styles.statusText}>
          {item.status.isLoanApproved
            ? 'Accepted'
            : item.status.isLoanRejected
            ? 'Rejected'
            : 'Pending'}
        </Text>
      </View>
    </View>
  );

  const renderHeader = () => (
    <View style={[styles.row, styles.headerRow]}>
      <View style={styles.cellContainer}>
        <Text style={styles.headerCell}>Name</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.headerCell}>Warehouse name</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.headerCell}>Warehouse ID</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.headerCell}>Commodity</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.headerCell}>Start date</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.headerCell}>End date</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.headerCell}>Total weight</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.headerCell}>No. of bags</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.headerCell}>Bag size</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.headerCell}>Loan amount</Text>
      </View>
      <View style={styles.cellContainer}>
        <Text style={styles.headerCell}>Status</Text>
      </View>
    </View>
  );
  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderComponent title="Loan request" />

      <ScrollView
        style={styles.container}
        contentContainerStyle={{alignItems: 'center'}}>
        <View style={styles.filterContainer}>
          <View style={styles.searchContainer}>
            <Searching />
            <TextInput
              style={styles.search}
              placeholder="Search"
              placeholderTextColor={'#707371'}
              onChangeText={text => setSearch(text)}
              // onSubmitEditing={handleSearch}
            />
          </View>
        </View>
        <ScrollView horizontal={true}>
      
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item, index) => index.toString()}
          ListHeaderComponent={renderHeader}
          horizontal
        />
      
    </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
};

export default LoanRequestsTabel;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingLeft: 18,
  },
  cellContainer: {
    width: 110,
    height: 60,
    justifyContent: 'center',
  },
  filterContainer: {
    height: height * 0.06,
    width: '90%',
    marginVertical: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  searchContainer: {
    width: '40%',
    height: '100%',
    borderWidth: 1,
    borderColor: '#707371',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  search: {
    width: '70%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 5,
    color: '#707371',
  },
  sortby: {
    width: '30%',
    height: '100%',
    borderWidth: 1,
    borderRadius: 8,
    borderColor: '#707371',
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
    width: '10%',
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
  lstContainer: {
    margin: 10,
  },
  row: {
    flexDirection: 'row',
    // borderBottomWidth: 1,
    // borderColor: '#ccc',
    paddingVertical: 10,
  },
  headerRow: {
    backgroundColor: '#F7F7F7',
  },
  cell: {
    paddingHorizontal: 10,
    // textAlign: 'center',
    minWidth: 100,
    justifyContent: 'center',
    fontFamily: 'NotoSerif-Regular',
    fontSize: 14,
    lineHeight: 21,
    color:'#000'
  },
  headerCell: {
    paddingHorizontal: 10,
    minWidth: 100,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    color:'#000'
  },
  statusBadge: {
    paddingHorizontal: 10,
    marginVertical: 5,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accepted: {
    backgroundColor: '#28a745',
    paddingHorizontal: 10,
    marginVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
  },
  rejected: {
    backgroundColor: '#FF5858',
    paddingHorizontal: 12,
    marginVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
  },
  statusText: {
    color: '#FFFFFF',
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
  },
  commotityContainer: {
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFE4F2',
    paddingHorizontal: 10,
  },
});

// Email: yanisem956@heweek.com
// Password: BharatGodam@123