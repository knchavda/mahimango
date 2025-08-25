import React from 'react';
import { StyleSheet, Text, View,Image } from 'react-native';

export default class FirstDemo extends React.Component {
  render() {
    return (
      <View style={styles.container}>
        <Text>First Demo!</Text>
		 <Image
		 style={styles.imagedemo}
          source={require('../assets/play_button.png')}
        />
		
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  imagedemo: {
    height : 80,
	width: 80,
  },
});
