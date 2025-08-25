  import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';
import { AppLoading } from 'expo'
import * as Font from 'expo-font';
import Router from './components/Routes'
import ApiKeys from './constants/ApiKeys';
import * as firebase from 'firebase';


export default class App extends React.Component {

	 constructor(props) {
    super(props)
    this.state = {
      fontLoaded: false,
	  isLoadingComplete: false,
      isAuthenticationReady: false,
      isAuthenticated: false,

    }
	 if (!firebase.apps.length) { firebase.initializeApp(ApiKeys.FirebaseConfig); }
    firebase.auth().onAuthStateChanged(this.onAuthStateChanged);
  }
    static navigationOptions = ({ navigation, screenProps }) => ({
                  header: { visible:false },
									//topBar: { visible: false, height: 0},
                  drawerLockMode: 'locked-closed',
});
	 // Initialize firebase...







  onAuthStateChanged = (user) => {
    this.setState({isAuthenticationReady: true});
    this.setState({isAuthenticated: !!user});
  }

	async componentDidMount() {

	await Font.loadAsync({
      'museo100-regular-webfont': require('./assets/fonts/museo100-regular-webfont_0.ttf'),
	  'museo300-regular-webfont': require('./assets/fonts/museo300-regular-webfont_0.ttf'),
	  'museo500-regular-webfont': require('./assets/fonts/museo500-regular-webfont_0.ttf'),
	  'museo700-regular-webfont': require('./assets/fonts/museo700-regular-webfont_0.ttf'),
	  'museo900-regular-webfont': require('./assets/fonts/museo900-regular-webfont_0.ttf'),
    });
   this.setState({ fontLoaded: true });
  }




  render() {

	  if ( !this.state.fontLoaded) {
      return (
        <AppLoading/>

      );
    } else {
      return (
         <Router/>
      );
    }
  }

}




const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',

    backgroundColor: '#ecf0f1',
  },
  paragraph: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#34495e',
  },
});

  