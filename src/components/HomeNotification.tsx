import {Text, View, TouchableOpacity, Dimensions, FlatList} from 'react-native';
import React, {useEffect, useState, ReactNode} from 'react';
import Cross from '../assets/Cross';
import EStyleSheet from 'react-native-extended-stylesheet';

EStyleSheet.build({$rem: Dimensions.get('window').width / 380});

interface HomeMenuProps {
  exitCallBack: () => void;
}
// should be changed based on api response
interface Notification {
  content: string;
  read: boolean;
  time: string;
}
export default function HomeNotification(props: HomeMenuProps) {
  const [currentPage, setCurrentPage] = useState<string>('All');
  const [notificationAll, setNotificationAll] = useState<Notification[]>([]);
  const [notificationRead, setNotificationRead] = useState<Notification[]>([]);
  const [notificationUnRead, setNotificationUnRead] = useState<Notification[]>(
    [],
  );
  const [notificationUnReadCount, setNotificationUnReadCount] =
    useState<ReactNode>(0);

  const handleAll = () => {
    setCurrentPage('All');
  };
  const handleUnRead = () => {
    setCurrentPage('UnRead');
  };
  const handleRead = () => {
    setCurrentPage('Read');
  };

  // make api request to get notification data here
  useEffect(() => {
    const staticData = [
      {
        content:
          'Your booking request to store wheat has been accepted by the Janko warehouse, Bihar. Your booking ID is #55678',
        read: false,
        time: '2 hrs ago',
      },
      {
        content:
          'Your booking request has been sent to the Janko warehouse, Bihar',
        read: false,
        time: '1 day ago',
      },
      {
        content: 'Your account has been created',
        read: true,
        time: '2 days ago',
      },
      {
        content:
          'Your booking request to store wheat has been accepted by the Janko warehouse, Bihar. Your booking ID is #55678',
        read: false,
        time: '2 hrs ago',
      },
      {
        content:
          'Your booking request has been sent to the Janko warehouse, Bihar',
        read: false,
        time: '1 day ago',
      },
      {
        content: 'Your account has been created',
        read: true,
        time: '2 days ago',
      },
      {
        content:
          'Your booking request to store wheat has been accepted by the Janko warehouse, Bihar. Your booking ID is #55678',
        read: false,
        time: '2 hrs ago',
      },
      {
        content:
          'Your booking request has been sent to the Janko warehouse, Bihar',
        read: false,
        time: '1 day ago',
      },
      {
        content: 'Your account has been created',
        read: true,
        time: '2 days ago',
      },
    ];
    setNotificationAll(staticData);
  }, []);

  useEffect(() => {
    const tempData = notificationAll;
    const tempRead = tempData.filter(item => item.read);
    const tempUnRead = tempData.filter(item => !item.read);
    setNotificationUnReadCount(tempUnRead.length);
    setNotificationRead(tempRead);
    setNotificationUnRead(tempUnRead);
  }, [notificationAll]);

  return (
    <View style={styles.notificationContainer}>
      <View style={styles.notification}>
        <View style={styles.notificationHeader}>
          <View style={styles.notificationHeaderTextContainer}>
            <Text style={styles.notificationHeaderText}>Notifications</Text>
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
              All
            </Text>
            <View style={styles.notificationOptionCountContainer}>
              <Text style={styles.notificationOptionCount}>
                {notificationUnReadCount}
              </Text>
            </View>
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
              Unread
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
              Read
            </Text>
          </TouchableOpacity>
        </View>
        {currentPage == 'All' && (
          <FlatList
            data={notificationAll}
            renderItem={({item}) => {
              return (
                <View
                  style={
                    item.read
                      ? styles.notificationRead
                      : styles.notificationUnRead
                  }>
                  <Text style={styles.notifications}>{item.content}</Text>
                  <Text style={styles.notificationsTime}>{item.time}</Text>
                </View>
              );
            }}
          />
        )}
        {currentPage == 'UnRead' && (
          <FlatList
            data={notificationUnRead}
            renderItem={({item}) => {
              return (
                <View style={styles.notificationUnRead}>
                  <Text style={styles.notifications}>{item.content}</Text>
                  <Text style={styles.notificationsTime}>{item.time}</Text>
                </View>
              );
            }}
          />
        )}
        {currentPage == 'Read' && (
          <FlatList
            data={notificationRead}
            renderItem={({item}) => {
              return (
                <View style={styles.notificationRead}>
                  <Text style={styles.notifications}>{item.content}</Text>
                  <Text style={styles.notificationsTime}>{item.time}</Text>
                </View>
              );
            }}
          />
        )}
      </View>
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
  },
  notificationHeaderText: {
    fontFamily: 'Poppins-SemiBold',
    color: 'black',
    fontSize: '20rem',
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
    width: '15%',
    aspectRatio: 1,
    borderRadius: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationOptionCount: {
    color: 'white',
    fontSize: '9rem',
  },
  notificationUnRead: {
    backgroundColor: '#CEDAE5',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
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
  notifications: {
    color: 'black',
    fontFamily: 'NotoSerif-Regular',
    fontSize: '15rem',
    marginBottom: '2%',
  },
  notificationsTime: {
    color: '#707371',
    alignSelf: 'flex-start',
  },
});
