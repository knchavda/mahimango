import React from 'react';
import { StyleSheet, Text, View,Image } from 'react-native';

export default class Splash extends React.Component {
	
	
	static navigationOptions = {
    title: '',
	 header: null,
  };
	
	componentDidMount(){
		
		 this.timeoutHandle = setTimeout(()=>{
          // Add your logic for the transition
         this.props.navigation.navigate('Login');
     }, 3000);
	}
	
	static navigationOptions = ({ navigation, screenProps }) => ({
                  drawerLockMode: 'locked-closed'
});
	
  render() {
    return (
      <View style={styles.container}>
       
		
		 <Image
		 style={styles.backgroundImage}
          source={require('../../assets/splash_bg.jpg')}
        />
		 <Image
		 style={styles.logoImage}
          source={require('../../assets/logo.png')}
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
  
   backgroundImage: {
        flex: 1,
        width: '100%',
        
    },
	
	logoImage: {
        
        width: 150,
		height:80,
        justifyContent:'center',
		alignItems:'center',
		alignSelf:'center', 
		position:'absolute'
    }
});
