import React, { Component  } from 'react';
import { Text  } from 'react-native';
import {
  StyleSheet,
  View,
  Modal,
  ActivityIndicator
} from 'react-native';

const LoaderLocation = props => {
  const {
    loading,
    ...attributes
  } = props;

  return (
    <Modal
      transparent={true}
	  style = {{height:180, width:250}}
      animationType={'none'}
      visible={loading}
      onRequestClose={() => {console.log('close modal')}}>
      <View style={styles.modalBackground}>
        <View style={styles.activityIndicatorWrapper}>
          <ActivityIndicator
		  color = "#fab003"
		  
            animating={loading} />
			
			 <Text style={{marginTop:20, textAlign:'center', fontSize:15, fontWeight:'bold'}}> Fetching  Location</Text>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'space-around',
    backgroundColor: '#00000040',
	
  },
  activityIndicatorWrapper: {
    backgroundColor: '#FFFFFF',
    height: 150,
    width: 150,
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around'
  }
});

export default LoaderLocation;