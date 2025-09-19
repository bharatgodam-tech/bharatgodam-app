import React, { useEffect, useMemo, useState } from 'react';
import { Dimensions, FlatList, Text, TouchableOpacity, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import Cross from '../assets/Cross';
import { NavigationProp, useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { getNotification, Mark_as_read } from '../service/api';
import { Notification } from '../types/entities';
import { RootStackParamList } from '../types/navigationTypes';
import { timeAgo } from '../utils/date';
import RatingModal from './RatingsModal';

EStyleSheet.build({ $rem: Dimensions.get('window').width / 380 });

interface HomeMenuProps {
  exitCallBack: () => void;
  title?: string;
}

export default function HomeNotification(props: HomeMenuProps) {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();

  const [notificationAll, setNotificationAll] = useState<Notification[]>([]);
  const [currentPage, setCurrentPage] = useState<'All' | 'UnRead' | 'Read'>('All');
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [bookingId, setBookingId] = useState('');

  // Memoized filtered notifications
  const notificationRead = useMemo(
    () => notificationAll.filter(item => item.messageStatus === 'read'),
    [notificationAll]
  );
  const notificationUnRead = useMemo(
    () => notificationAll.filter(item => item.messageStatus === 'unread'),
    [notificationAll]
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
  const bookingIdRegex = /\b(?:BK-\d+|A\d+)\b/;
  const match = notification.message.match(bookingIdRegex);
  const bookingId = match?.[0];
  if (
    notification.message.toLowerCase().includes('withdrawal') ||
    notification.message.toLowerCase().includes('successful')
  ) {
    if (bookingId) {
      setBookingId('');
      setModalVisible(false);
      setTimeout(() => {
        setBookingId(bookingId);
        setModalVisible(true);
        setTimeout(()=>{
            Mark_as_read(notification._id);
       fetchNotifications();
        },2000)
      }, 100);
      return;
    }
  }
   if (
      notification.message.includes('Grading and expiry date confirmation for your booking') &&
      bookingId
    ) {
      navigation.navigate('AcceptWithdrawal', { bookingId });
      props.exitCallBack?.(); 
      return;
    }

  if (notification.messageStatus === 'unread') {
    try {
      await Mark_as_read(notification._id);
      await fetchNotifications();
    } catch (e) {
      console.error('Error marking as read:', e);
    }
  }
};


  const fetchNotifications = async () => {
    try {
      const response = await getNotification();
      const sortedNotifications = response.sort(
        (a: Notification, b: Notification) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setNotificationAll([...sortedNotifications]);
    } catch (error: any) {
      console.error('Failed to fetch notifications', error);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const renderNotificationItem = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      style={item.messageStatus === 'read' ? styles.notificationRead : styles.notificationUnRead}
      onPress={() => handleNotificationPress(item)}
    >
      <Text style={styles.notificationTitle}>{item.message}</Text>
      <Text style={styles.notificationsTime}>{timeAgo(new Date(item.createdAt))}</Text>
    </TouchableOpacity>
  );

  const getCurrentData = () => {
    switch (currentPage) {
      case 'Read':
        return notificationRead;
      case 'UnRead':
        return notificationUnRead;
      default:
        return notificationAll;
    }
  };

  return (
    <View style={styles.notificationContainer}>
      <View style={styles.notification}>
        <View style={styles.notificationHeader}>
          <View style={styles.notificationHeaderTextContainer}>
            <Text style={styles.notificationHeaderText}>{t('Notifications')}</Text>
          </View>
          <TouchableOpacity style={styles.headerButton} onPress={props.exitCallBack}>
            <Cross />
          </TouchableOpacity>
        </View>

        <View style={styles.notificationOptionsContainer}>
         {['All'].map(type => (
          // {['All', 'Unread'].map(type => (
            <TouchableOpacity
              key={type}
              style={styles.notificationOptions}
              onPress={() => setCurrentPage(type as any)}
            >
              <Text
                style={
                  currentPage === type
                    ? styles.notificationOptionsTextActive
                    : styles.notificationOptionsTextIdle
                }
              >
                {t(type)}
              </Text>
              {type === 'All' && notificationUnRead.length > 0 && (
                <View style={styles.notificationOptionCountContainer}>
                  <Text style={styles.notificationOptionCount}>{notificationUnRead.length}</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <FlatList
          data={getCurrentData()}
          keyExtractor={item => item._id}
          renderItem={renderNotificationItem}
        />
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
