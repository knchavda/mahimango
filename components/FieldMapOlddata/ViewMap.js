	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,WebView,TextInput,TouchableHighlight,TouchableOpacity, Keyboard,ScrollView, BackHandler, Dimensions,Platform,AsyncStorage, ToastAndroid,Alert  } from 'react-native';
import { NavigationActions } from "react-navigation";
import * as Permissions from 'expo-permissions';
import Constants from 'expo-constants';
import * as Location from 'expo-location';
import {  Notifications } from 'expo';
import MapView, { ProviderPropType, Marker, AnimatedRegion,Polyline } from 'react-native-maps';
import * as myAppConst from '../AppConstants';
import * as myConstClass from '../EnConstant';
import Loader from '../loader';
import haversine from "haversine";
const screen = Dimensions.get('window');
const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;
const ASPECT_RATIO = screen.width / screen.height;
const LATITUDE = 30.7069;
const LONGITUDE = 76.6907;
const LATITUDE_DELTA = 0.0922;
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;
import TimerMixin from 'react-timer-mixin';
import geolib from 'geolib';
var polyline = require('@mapbox/polyline');
const timer = require('react-native-timer');
//import BackgroundTask from 'react-native-background-task'

const GEOLOCATION_OPTIONS = { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 };



	export default class ViewMap extends React.Component {

		static navigationOptions = {
		title: '',
		 header: null,
	  };


	   constructor(props) {
		    super(props);
			
		   this.state = {
			   date:'',
			   month:'',
			   userId:'',img:''
             };
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			//this.runbackgroundtask = this.runbackgroundtask.bind(this);
          }

		static navigationOptions = ({ navigation, screenProps }) => ({
                  //drawerLockMode: 'locked-closed'
});


componentWillMount() {
	var url = this.props.navigation.state.params.url;
   BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {
           this.setState ({userId: value+"",url:url}, function(){
			// console.log(this.state.url,'-------------------');
                            }.bind(this));


					  }).done();
}
async componentWillReceiveProps(nextProps){
	
	var url = nextProps.navigation.state.params.url;
	
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
    AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {
           this.setState ({userId: value+"",url:url}, function(){
			   
                            }.bind(this));
           }).done();
}

componentWillUnmount(){
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}
handleBackButtonClick(){
	this.props.navigation.goBack(null);
	 return true;
}





  


	  render() {
		  console.log(this.state.url);
		return (
		  <View style={styles.container}>
             <View style={{flexDirection:'column',height: 70,backgroundColor:'#fab003',
	           justifyContent:'center',
			   shadowColor: '#e3e3e3',
									shadowOffset: { height: 3, width: 3 },
									shadowOpacity: 0.5,
									shadowRadius: 1,
									elevation: 2,
                   }}>

					<View style={{ flex:2}}>
				   </View>


						  <View style={{ flex:8, flexDirection:'row', marginTop:15}}>
								  <TouchableOpacity activeOpacity={.5} onPress={this.handleBackButtonClick} style={{flex:1,alignItems:'flex-start',}}>
									<Image
									  style = {{height:25, width:25, marginLeft: 5, marginTop: 5, alignSelf:'center'}}
									 source={require('../../assets/back.png')}
								 />
								</TouchableOpacity>



								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18, paddingRight:5, fontFamily:'museo900-regular-webfont',  paddingTop: 5}}>{myConstClass.field_map_history}</Text>

							<TouchableOpacity activeOpacity={.5} onPress={this.handleRetailerClick} style={{flex:1,alignItems:'flex-start',}}>
									<Image
									  style = {{height:28, width:28, marginRight: 5, marginTop: 5, alignItems:'center'}}
									 source={require('../../assets/grp.png')}
								 />
								</TouchableOpacity>

						</View>



				</View>


				 <View
				 style= {styles.contentContainer}
				 >
				<WebView
				      originWhitelist={['*']}
                         // automaticallyAdjustContentInsets={false}
						   //useWebKit={true}
						  source={{uri:this.state.url}}
						   style={{height:height,width:width}}
						   startInLoadingState={true}
						   javaScriptEnabled={true}
							decelerationRate="normal"
						  // onShouldStartLoadWithRequest={(req)=> {return true}}
		              />
				 </View>


				   
				   
				  

				
 </View>
		);
	  }
	}

	const styles = StyleSheet.create({
	  container: {
		flex: 1,
		flexDirection:'column',
		backgroundColor: '#fff',

	  },

	   contentContainer: {


	flex:1

  },




		punchin:{
	 height:40,
	 width: 100,


    backgroundColor:'#76b729',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#76b729',
	alignItems:'center',
	justifyContent:'center',
	 shadowColor: '#e3e3e3',
						  shadowOffset: { height: 2, width: 2 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,

  },

  punchout:{
	 height:40,
	 width: 100,


    backgroundColor:'#c01214',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#c01214',
	alignItems:'center',
	justifyContent:'center',

	 shadowColor: '#e3e3e3',
						  shadowOffset: { height: 2, width: 2 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,

  },

  circle: {
    width: 30,
    height: 30,
    borderRadius: 30 / 2,
    backgroundColor: 'red',
},


circlegreen: {
    width: 30,
    height: 30,
    borderRadius: 30 / 2,
    backgroundColor: '#008000',
},

pinText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 20,
    marginBottom: 10,
},

  submit:{
	 //height:45,
	 //width:150,
    marginRight:10,
    marginLeft:10,
    marginTop:20,
    paddingTop:10,
    paddingBottom:10,
	paddingLeft:6,
	paddingRight:6,
    backgroundColor:'#ff0000',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#ff0000',
	alignSelf:'center',

  },
  submitText:{
      color:'#fff',
      textAlign:'center',
	  fontFamily:'museo700-regular-webfont'
  },
   InputConatiner:{
		  flexDirection:'row',
      flex:1,
		 // marginLeft:10,
		  //marginRight:10,
      justifyContent:'center',
      alignSelf:'center',
      alignItems:'center',
      borderBottomWidth:1,
      borderColor:'#EAEAEA',
      marginLeft:5,
      marginRight:5


	  },
   input: {
        fontSize: 16,
        color: '#353535',
        paddingVertical: 11,
        paddingLeft:2,
	  //	textAlign:'center',
		width:width-40,
		//  fontFamily:'Roboto-Light',
      },
	});
