import React, {useEffect, useState} from 'react';
import {Dimensions, FlatList, Text, TouchableOpacity, View} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Cross from '../assets/Cross'; // Ensure you have a cross icon component
//import { cacheNotifications, fetchNotificationsFromAPI, getCachedNotifications } from '../utils/Notification';
import {NavigationProp, useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {getNotification, Mark_as_read} from '../service/api';
import {Notification} from '../types/entities';
import {RootStackParamList} from '../types/navigationTypes';
import {timeAgo} from '../utils/date';
import RatingModal from './RatingsModal';

EStyleSheet.build({$rem: Dimensions.get('window').width / 380});

interface HomeMenuProps {
  exitCallBack: () => void;
  title?: string;
}

// interface Notification {
//   title?: string;
//   content: string;
//   read: boolean;
//   time: string;
// }

export default function HomeNotification(props: HomeMenuProps) {
  const {t} = useTranslation();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  // Dummy data

  const [notificationAll, setNotificationAll] = useState<Notification[]>([]);
  const [currentPage, setCurrentPage] = useState<string>('All');
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  // const [modalVisible, setModalVisible] = useState<boolean>(true);
  const [bookingId, setBookingId] = useState('');

  const notificationRead = notificationAll.filter(
    item => item.messageStatus === 'read',
  );
  const notificationUnRead = notificationAll.filter(
    item => item.messageStatus === 'unread',
  );

  const handleAll = () => {
    setCurrentPage('All');
  };

  const handleUnRead = () => {
    setCurrentPage('UnRead');
  };

  const handleRead = () => {
    setCurrentPage('Read');
  };

  const handleNotificationPress = async (notification: Notification) => {
    // setBookingId('BK-7964');
    // setModalVisible(true);

    if (notification.messageStatus === 'unread') {
      try {
        const response = await Mark_as_read(notification._id);
        await fetchNotifications();
        console.log('Message marked as unread');
      } catch (error) {
        console.log(error);
      }
    }

    if (
      notification.message.includes(
        'Grading and expiry date confirmation for your booking',
      )
    ) {
      const bookingIdRegex = /BK-[0-9]+/;
      const match = notification.message.match(bookingIdRegex);
      if (match) {
        navigation.navigate('AcceptWithdrawal', {bookingId: match[0]});
        props.exitCallBack();
      }
    }

    // console.log(notification.message)

    if (notification.message.includes('Withdrawl')) {
      const bookingIdRegex = /BK-[0-9]+/;
      const match = notification.message.match(bookingIdRegex);
      console.log('match', match);
      if (match) {
        setBookingId(match[0]); //
        console.log('Hello, ' + bookingId);
        setModalVisible(true);
      }
    }
  };

  console.log('bookingId', bookingId);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await getNotification();
      setNotificationAll(response);
    } catch (error: any) {
      console.log(error.response.data.error);
      console.error('Failed to fetch notifications', error);
    }
  };

  return (
    <View style={styles.notificationContainer}>
      <View style={styles.notification}>
        <View style={styles.notificationHeader}>
          <View style={styles.notificationHeaderTextContainer}>
            <Text style={styles.notificationHeaderText}>
              {t('Notification')}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={props.exitCallBack}>
            <Cross />
          </TouchableOpacity>
        </View>
        <View style={styles.notificationOptionsContainer}>
          <TouchableOpacity
            style={styles.notificationOptions}
            onPress={handleAll}>
            <Text
              style={
                currentPage == 'All'
                  ? styles.notificationOptionsTextActive
                  : styles.notificationOptionsTextIdle
              }>
              {t('All')}
            </Text>
            {notificationUnRead.length > 0 && (
              <View style={styles.notificationOptionCountContainer}>
                <Text style={styles.notificationOptionCount}>
                  {notificationUnRead.length}
                </Text>
              </View>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.notificationOptions}
            onPress={handleUnRead}>
            <Text
              style={
                currentPage == 'UnRead'
                  ? styles.notificationOptionsTextActive
                  : styles.notificationOptionsTextIdle
              }>
              {t('Unread')}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.notificationOptions}
            onPress={handleRead}>
            <Text
              style={
                currentPage == 'Read'
                  ? styles.notificationOptionsTextActive
                  : styles.notificationOptionsTextIdle
              }>
              {t('Read')}
            </Text>
          </TouchableOpacity>
        </View>
        {notificationAll.length > 0 && (
          <FlatList
            data={
              currentPage === 'All'
                ? notificationAll
                : currentPage === 'UnRead'
                ? notificationUnRead
                : notificationRead
            }
            renderItem={({item}) => (
              <TouchableOpacity
                style={
                  item.messageStatus === 'read'
                    ? styles.notificationRead
                    : styles.notificationUnRead
                }
                onPress={() => handleNotificationPress(item)}>
                <Text style={styles.notificationTitle}>{item.message}</Text>
                <Text style={styles.notificationsTime}>
                  {timeAgo(new Date(item.createdAt))}
                </Text>
              </TouchableOpacity>
            )}
          />
        )}
      </View>
      <RatingModal
        isVisible={modalVisible}
        setIsVisible={setModalVisible}
        bookingId={bookingId}
        onclose={() => setModalVisible(false)}
      />
    </View>
  );
}

const styles = EStyleSheet.create({
  notificationContainer: {
    backgroundColor: 'rgba(0,0,0,0.4)',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notification: {
    backgroundColor: 'white',
    width: '90%',
    height: '82%',
  },
  notificationHeader: {
    width: '100%',
    height: '10%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationHeaderTextContainer: {
    flex: 5.5,
    alignItems: 'flex-end',
    paddingLeft: '2rem',
  },
  notificationHeaderText: {
    fontFamily: 'Poppins-SemiBold',
    color: 'black',
    fontSize: 20,
  },
  headerButton: {
    flex: 3,
    alignItems: 'center',
  },
  notificationOptionsContainer: {
    height: '10%',
    width: '100%',
    flexDirection: 'row',
  },
  notificationOptions: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#707371',
  },
  notificationOptionsTextActive: {
    color: 'black',
    fontWeight: '500',
    marginRight: '2rem',
  },
  notificationOptionsTextIdle: {
    color: 'grey',
    fontWeight: '400',
    marginRight: '2rem',
  },
  notificationOptionCountContainer: {
    backgroundColor: '#0C447D',
    width: 24,
    aspectRatio: 1,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationOptionCount: {
    color: 'white',
    fontSize: 14,
  },
  notificationUnRead: {
    backgroundColor: '#CEDAE5',
    width: '100%',
    justifyContent: 'center',
    //alignItems: 'center',
    paddingVertical: '5%',
    paddingHorizontal: '7.5%',
    borderBottomWidth: 1,
    borderColor: '#707371',
  },
  notificationRead: {
    width: '100%',
    justifyContent: 'center',
    paddingVertical: '5%',
    paddingHorizontal: '7.5%',
    borderBottomWidth: 1,
    borderColor: '#707371',
  },
  notificationTitle: {
    color: 'black',
    fontFamily: 'NotoSerif-Bold',
    fontSize: 14,
    marginBottom: '2%',
  },
  notificationsTime: {
    color: '#2F6D8C',
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    width: '80%',
    padding: '5%',
    borderRadius: 10,
  },
  modalTitle: {
    fontSize: '18rem',
    fontFamily: 'Poppins-SemiBold',
    marginBottom: '2%',
  },
  modalText: {
    fontSize: '16rem',
    fontFamily: 'Poppins-Regular',
    marginBottom: '2%',
  },
  modalTime: {
    fontSize: '12rem',
    fontFamily: 'Poppins-Regular',
    color: '#2F6D8C',
  },
  closeButton: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
});
