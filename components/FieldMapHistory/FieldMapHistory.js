import React from 'react';
import { StyleSheet,AppState,Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler, Dimensions,Platform,AsyncStorage, ToastAndroid,Alert  } from 'react-native';
import { NavigationActions } from "react-navigation";
import * as Permissions from 'expo-permissions';
import Constants from 'expo-constants';
import * as Location from 'expo-location';
import {  Notifications } from 'expo';
import MapView, { ProviderPropType, Marker, AnimatedRegion,Polyline } from 'react-native-maps';
import * as myAppConst from '../AppConstants';
import * as myConstClass from '../EnConstant';
import Loader from '../loader';
import haversine from "haversine"
import * as BackgroundFetch from 'expo-background-fetch';
const screen = Dimensions.get('window');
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



	export default class FieldMapHistory extends React.Component {

		static navigationOptions = {
		title: '',
		 header: null,
	  };


	   constructor(props) {
		    super(props);
			this.trackcountnum= 0;
			 watchID = (null: ?number)
			 this.arrdata = []
			 this.retailerid = 0
			 this.timerenable = false
			 this.timer = null;
		   this.state = {
			     appState: AppState.currentState,
			   location: { coords: {latitude: 0, longitude: 0}},
			   punchinId:'',
			    punchinenable: false,
			   userId:'',
			   isWebServiceCall: false,
			   isLoading: false,
			   marginBottom: 1,
			latitude: LATITUDE,
			longitude: LONGITUDE,
			curLoc: {},
			routeCoordinates: [],
			coords1: [],
			distanceTravelled: 0,
			currendate:'',
			punchouttime:'',
			punchintime:'',
			 ready: true,
			showCancel: false,
			imagemarker1:'../../assets/addressone.png',
			imagemarker2:'../../assets/address_new.png',
			finalimage:'../../assets/addressone.png',
			prevLatLng: {},
			num:0,
			coordinate: new AnimatedRegion({
			 latitude: LATITUDE,
			 longitude: LONGITUDE
			}),





			 movinglatitude: '',
			 movinglongitude: '',



			  markersgoogle: [],

			coords: '',
			showcolorgreen:true,



			  datalocation:[],
			  retailerId: '0',


			   region: {
				  latitude:  LATITUDE,
				  longitude:LONGITUDE,
				  latitudeDelta: LATITUDE_DELTA,
				  longitudeDelta: LONGITUDE_DELTA,
				},


		  };
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.handleRetailerClick = this.handleRetailerClick.bind(this);

			this.calcDistance = this.calcDistance.bind(this);
			this.sendformDataLocation = this.sendformDataLocation.bind(this);
			this.removelocationUpdates = this.removelocationUpdates.bind(this);
			this.getPunhinId = this.getPunhinId.bind(this);
			this.GetTime = this.GetTime.bind(this);
			this.getcurrentLocation = this.getcurrentLocation.bind(this);
			this.getDirections = this.getDirections.bind(this);
			this.getallSalesman = this.getallSalesman.bind(this);

			//this.runbackgroundtask = this.runbackgroundtask.bind(this);



	   }

		static navigationOptions = ({ navigation, screenProps }) => ({
                  //drawerLockMode: 'locked-closed'
});

 


		 async componentDidMount() {
			  AppState.addEventListener('change', this._handleAppStateChange);
			 	var AllPolyline = await AsyncStorage.getItem('AllPolData');
				if(AllPolyline !== null) {
					this.setState({coords1: JSON.parse(AllPolyline)});
				}
 
			var st =	setInterval( async() => { 
			let location = await Location.hasServicesEnabledAsync();
			this.setState({loc:location});
					if(location == false){
						alert('Location services are disabled');
						clearInterval(st);
					  }  
					  

		     }, 500);
		 }
		  componentWillUnmount() {
         AppState.removeEventListener('change', this._handleAppStateChange);
        }

		 
   _handleAppStateChange = nextAppState => {
				 if (nextAppState === 'active') {
					console.log('state active');
				  } 
				else if(nextAppState === 'background'){
					setInterval( async() => { 
			             console.log('background');
						 console.log(this.state.isLoading);
						 AsyncStorage.getItem(myAppConst.TRACKER_ON_OFF).then((value) => {
                           console.log('value TRACKER_ON_OFF', value)
						   if(value == 'true'){
							      this.setState ({showCancel: true})
							      console.log('df');
								 this.interval1;
								  
								
						   }
                     
                         }).done();
						  
                     }, 6000);
				}
				else if(nextAppState === 'inactive'){
					console.log('sdfsdfgdfg');
				}
				else{
					console.log('no');
				}
     }
	
		//runbackgroundtask(){

			//BackgroundTask.register(() => {
			//	  console.log('Hello from a background task')
				//  this.intervalnew
				//})
		//}

		onMapReady = (e) => {
    if(!this.state.ready) {
      this.setState({ready: true});
	  this.setState({marginBottom: 0});
    }
  };


		async getallSalesman(){



		  this.setState({isLoadingisLoading:true})

		  let urllocal = myAppConst.BASE_URL+'salesretailer/'+this.state.userId;

		 //console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		 this.setState({isLoading:false})
		if(responseJson.status == true){

			if( responseJson.data.length > 0){
				var arrdata = [];
			  responseJson.data.map((mark, key)=>{

				 var obj = {
					 coordinates: {
				  latitude: parseFloat(mark.lat),
				  longitude: parseFloat(mark.long),
				},
				'full_name': mark.full_name,
				'shop_name': mark.shop_name,
				'image': mark.image,
				'uid': mark.uid,


				}

				arrdata.push(obj);


			 })
			 this.setState({datalocation: arrdata})
			}else{

				 Alert.alert(
			  'Alert',
			  'No Retailer Available',
			  [



				{text: 'Ok', onPress: () =>{this.handleBackButtonClick()}},
			  ],
				  { cancelable: true }
				  )
			  }



		}else{


			Alert.alert(
			  'Alert',
			  'User is not Authorised',
			  [



				{text: 'Ok', onPress: () =>{this.handleBackButtonClick()}},
			  ],
				  { cancelable: true }
				  )



		}
      //console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	   this.setState({isLoading:false})
    });

		}

     interval1 = setInterval(() => {
			   console.log("Hi -"+this.state.isWebServiceCall+ "-"+this.state.punchinId);
	           if(!this.state.isWebServiceCall && this.state.punchinId != ''){
				if(this.state.datalocation.length > this.trackcountnum ){
						this.locationTrack(this.trackcountnum)
					}else{
						this.trackcountnum = 0;
						this.locationTrack(this.trackcountnum)
					}

			}

      //  }, 1*60*1000); //1 mins seconds
		}, 5000); //20000 ms =15 seconds
		interval = setInterval(() => {
			
            //console.log("Hi -"+this.state.isWebServiceCall+ "-"+this.state.punchinId);
			 /* ToastAndroid.showWithGravity(
										  'Hi',
										  ToastAndroid.SHORT,
										  ToastAndroid.CENTER,
										); */


                 if(!this.state.isWebServiceCall && this.state.punchinId != ''){
				 //console.log("Hi done");

				 /* ToastAndroid.showWithGravity(
										  'Hi In'+this.trackcountnum,
										  ToastAndroid.SHORT,
										  ToastAndroid.CENTER,
										);*/
					if(this.state.datalocation.length > this.trackcountnum ){
						this.locationTrack(this.trackcountnum)
					}else{
						this.trackcountnum = 0;
						this.locationTrack(this.trackcountnum)
					}

			}

      //  }, 1*60*1000); //1 mins seconds
		}, 5000); //20000 ms =15 seconds



		locationChanged = (location) => {


     this.setState({latitude:location.coords.latitude})
	  this.setState({longitude:location.coords.longitude})

  }



		locationTrack = async(val) => {
			let llLoc = await Location.getCurrentPositionAsync({});
			const {latitude,
			longitude } = llLoc.coords;

			var iniLong = llLoc.coords.longitude;
			var iniLat = llLoc.coords.latitude;

			const newCoordinate = {
				latitude,
				longitude
			};

			var oldLong = await AsyncStorage.getItem('Long');
			var oldLat = await AsyncStorage.getItem('Lat');
			//alert(oldLong);
			//alert(oldLat);
			if (oldLong == '') {
				oldLong = iniLong;
			}
			if (oldLat == '') {
				oldLat = iniLat;
			}

			this.getDirections(oldLat, oldLong ,iniLat,iniLong)

	/* if(this.state.prevLatLng.latitude != undefined){
		alert('defined'+this.state.prevLatLng.latitude)

		this.getDirections(this.state.movinglatitude, this.state.movinglongitude ,iniLat, iniLong)

		this.setState({
         latitude,
         longitude,

         prevLatLng: newCoordinate,
       })


	}else{


		this.setState({
         latitude,
         longitude,

         prevLatLng: newCoordinate,
       })


	} */





		this.setState({
         latitude,
         longitude,

         prevLatLng: newCoordinate,
       })



	const Location1Str = iniLat + "," + iniLong;
	//var  Location2Str = oldLat + "," + oldLong;

	var  Location2Str = this.state.datalocation[val].coordinates.latitude + "," + this.state.datalocation[val].coordinates.longitude;


	        let retailerId = 0;
	       let ApiURL = "https://maps.googleapis.com/maps/api/distancematrix/json?";

	       let params = `origins=${Location1Str}&destinations=${Location2Str}&key=${'AIzaSyCqj879GqActsVPEczhEKiTSei10bZqxZU'}`; // you need to get a key
	       let finalApiURL = `${ApiURL}${encodeURI(params)}`;

		   console.log('final url',finalApiURL )

	       let fetchResult =  await fetch(finalApiURL); // call API
	       let Result =  await fetchResult.json(); // extract json
          console.log('my resul-',Result);
				 //alert(JSON.stringify(Result));
				 if(Result.rows[0].elements[0].status !== "ZERO_RESULTS") {
					 //alert(Result.rows[0].elements[0].distance.value+' meters');

					if(Result.rows[0].elements[0].distance.value <=50) {
						retailerId = this.state.datalocation[val].uid;
								alert('You Reached the destination '+this.state.datalocation[val].full_name);
						}

						// call api

						//this.setState({retailerId: retailerId})
					     this.retailerid = retailerId

						 this.sendformDataLocation(iniLat, iniLong,this.state.distanceTravelled, retailerId )





				 }

}






		 removelocationUpdates(){

			 this.setState({punchinenable:false})
			 this.setState ({isWebServiceCall: true})
			  this.setState ({coords: ''})
			  this.setState ({showCancel: false})
			   this.setState ({markersgoogle: []})

			     clearInterval(this.interval)
					 			AsyncStorage.removeItem('AllPolData')
	              AsyncStorage.removeItem(myAppConst.TRACKER_ON_OFF)
								AsyncStorage.removeItem(myAppConst.PUNCH_IN_TIME)
								AsyncStorage.removeItem(myAppConst.PUNCH_IN_ID)
								AsyncStorage.removeItem(myAppConst.DISTANCE_TRAVELLED)
								AsyncStorage.removeItem(myAppConst.LATITUDE_DATA)
								AsyncStorage.removeItem(myAppConst.LONGITUDE_DATA)
								AsyncStorage.removeItem(myAppConst.ROUTE_POINTS)

	                        this.setState({punchinId : ''})

	    let formData = new FormData();

	//  let dis =   parseFloat(this.state.distanceTravelled).toFixed(2)

	        formData.append('tid',  this.state.punchinId);


		  formData.append('long', this.state.longitude);
		   formData.append('lat', this.state.latitude);

		   formData.append('retailer_id', this.retailerid);
		   formData.append('total_km', this.state.distanceTravelled);
		   formData.append('status', 1);


  //console.log(formData);

  return fetch('https://mypledgeapp.com/trackerdetailadd',{
  method: 'POST',
  headers : {
'Accept': 'application/json',

 'Content-Type': 'multipart/form-data',
},
  body: formData,
  }).then((response) => response.json())
    .then((responseJson) => {
	  this.setState({isLoading:true})
	  //console.log("response image", responseJson)
	   this.setState({isLoading:false})
	    this.setState ({isWebServiceCall: false}, function(){
			                  //alert(this.state.full_code+"");


                            }.bind(this));
    if(responseJson.success == true){
			//alert(responseJson.message)
			 ToastAndroid.showWithGravity(
										  'User punch out successfully',
										  ToastAndroid.SHORT,
										  ToastAndroid.CENTER,
										);
										 this.setState({
									showCancel: false
								});

								AsyncStorage.removeItem(myAppConst.TRACKER_ON_OFF)
								AsyncStorage.removeItem(myAppConst.PUNCH_IN_TIME)
								AsyncStorage.removeItem(myAppConst.PUNCH_IN_ID)
								AsyncStorage.removeItem(myAppConst.DISTANCE_TRAVELLED)
								AsyncStorage.removeItem(myAppConst.LATITUDE_DATA)
								AsyncStorage.removeItem(myAppConst.LONGITUDE_DATA)
								AsyncStorage.removeItem(myAppConst.ROUTE_POINTS)




										this.getcurrentLocation();
			   //this.handleBackButtonClick()
		}else{
         console.log('heloo.....',responseJson.message);
			alert(responseJson.message);

		}



  }).catch(err => {
    console.log(err)
	 this.setState({isLoading:false})
    alert(err);
	this.setState ({isWebServiceCall: false}, function(){
			                  //alert(this.state.full_code+"");


                            }.bind(this));


  }) ;



   }






		 async getDirections(startLat, startlang ,destLat, destlang) {

			//console.log('direction call');
        try {


			fetch('https://maps.googleapis.com/maps/api/directions/json?origin='+startLat+','+startlang+'&destination='+destLat+','+destlang+'&'+'sensor=false&key=AIzaSyCqj879GqActsVPEczhEKiTSei10bZqxZU&alternatives=false',{
		method: 'GET',
		headers : {
	'Accept': 'application/json',
	 'Content-Type': 'multipart/form-data',
	},
}).then((response) => response.json())
			.then(async(responseJson) => {

				//console.log('kaksakshk'+JSON.stringify(responseJson))
				if (responseJson.routes.length) {



             this.setState({
                coords: this.decode(responseJson.routes[0].overview_polyline.points) // definition below
            });

						for(var i=0; i<this.state.coords.length; i++) {
							var lat = this.state.coords[i].latitude;
							var lang = this.state.coords[i].longitude;
							var cor = {latitude:lat, longitude:lang};
							this.state.coords1.push(cor);
						}
				await AsyncStorage.setItem('AllPolData', JSON.stringify(this.state.coords1));
			//alert(JSON.stringify(this.state.coords));

		//console.log('data direction routes',this.state.coords)
        }
		}).catch(err => {
			alert(err);
		}) ;


        } catch(error) {
            alert(error)
            return error
        }

		await AsyncStorage.setItem('Long', JSON.stringify(destlang));
		await AsyncStorage.setItem('Lat', JSON.stringify(destLat));
    }



		decode = (t,e) => {
			{
				for(var n,o,u=0,l=0,r=0,d= [],h=0,i=0,a=null,c=Math.pow(10,e||5);u<t.length;){a=null,h=0,i=0;do a=t.charCodeAt(u++)-63,i|=(31&a)<<h,h+=5;while(a>=32);n=1&i?~(i>>1):i>>1,h=i=0;do a=t.charCodeAt(u++)-63,i|=(31&a)<<h,h+=5;while(a>=32);o=1&i?~(i>>1):i>>1,l+=n,r+=o,d.push([l/c,r/c])}return d=d.map(function(t){return{latitude:t[0],longitude:t[1]}})
					}
	}







		GetTime() {

    // Creating variables to hold time.
    var date, TimeType, hour, minutes, seconds, fullTime;

    // Creating Date() function object.
    date = new Date();

    // Getting current hour from Date object.
    hour = date.getHours();

    // Checking if the Hour is less than equals to 11 then Set the Time format as AM.
    if(hour <= 11)
    {

      TimeType = 'AM';

    }
    else{

      // If the Hour is Not less than equals to 11 then Set the Time format as PM.
      TimeType = 'PM';

    }


    // IF current hour is grater than 12 then minus 12 from current hour to make it in 12 Hours Format.
    if( hour > 12 )
    {
      hour = hour - 12;
    }

    // If hour value is 0 then by default set its value to 12, because 24 means 0 in 24 hours time format.
    if( hour == 0 )
    {
        hour = 12;
    }


    // Getting the current minutes from date object.
    minutes = date.getMinutes();

    // Checking if the minutes value is less then 10 then add 0 before minutes.
    if(minutes < 10)
    {
      minutes = '0' + minutes.toString();
    }


    //Getting current seconds from date object.
    seconds = date.getSeconds();

    // If seconds value is less than 10 then add 0 before seconds.
    if(seconds < 10)
    {
      seconds = '0' + seconds.toString();
    }


    // Adding all the variables in fullTime variable.
    fullTime = hour.toString() + ':' + minutes.toString() + ' ' + TimeType.toString();


    // Setting up fullTime variable in State.
    this.setState({

      punchintime: fullTime

    });
  }







		_handleNotification = (notification) => {


	try{

		//console.log('data android home', notification)



		if(notification.origin == 'selected' ){


				if(notification.data.code == 1){

						   this.props.navigation.navigate('TargetDetails')

					  } else if(notification.data.code == 2){
						  this.props.navigation.navigate('ClaimDetail')

					  }
					   else if(notification.data.code == 3){

						  if(notification.data.user_role == 5 || notification.data.user_role == 6 || notification.data.user_role == 4 ){
							  this.props.navigation.navigate('DispatchHistory')
						   }else if(notification.data.user_role == 7 ){
							  this.props.navigation.navigate('OrderHistoryRetailer')
						  }else if(notification.data.user_role == 8){
							  this.props.navigation.navigate('OrderHistorySales')

						  }


						  else{
							 this.props.navigation.navigate("DispatchHistory", {
						name: "HomeScreen",


					  });
						  }


						  //this.props.navigation.navigate('OrderDetails')

					  }
					   else if(notification.data.code == 4){

						  this.props.navigation.navigate('Notification')

					  } else if(notification.data.code == 8){

						  this.props.navigation.navigate('Notification')

					  }

					  else if(notification.data.code == 5){
						   if(notification.data.user_role == 5 || notification.data.user_role == 6 || notification.data.user_role == 4 ){
							  this.props.navigation.navigate('OrderHistory')
						   }else if(notification.data.user_role == 7 ){
							  this.props.navigation.navigate('OrderHistoryRetailer')
						  }else if(notification.data.user_role == 8){
							  this.props.navigation.navigate('OrderHistorySales')

						  }


					  }


		}



	}catch(error){
		//alert('error');
	}

  };


		componentWillMount() {
	
			const { navigation } = this.props;

     this.focusListener = navigation.addListener("didFocus", () => {
       this._notificationSubscription = Notifications.addListener(this._handleNotification);
    });

		 Location.watchPositionAsync(GEOLOCATION_OPTIONS, this.locationChanged);

      var monthNames = ["January", "February", "March", "April", "May", "June",
                   "July", "August", "September", "October", "November", "December"
               ];


			  var today = new Date();
				date=today.getDate() + " "+ monthNames[today.getMonth()] +" "+ today.getFullYear();
				//console.log('date=='+date);
			this.setState ({currendate: date+""}, function(){


							        this.GetTime();
                            }.bind(this));


    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);



	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                            // console.log("userId=="+value,this.state.userId+"")
							   this.getallSalesman();
                            }.bind(this));


					  }).done();






					   AsyncStorage.getItem(myAppConst.TRACKER_ON_OFF).then((value) => {

						   //console.log('value TRACKER_ON_OFF', value)
						   if(value == null){
							   //this.getcurrentLocation();
							   this.setState ({showCancel: false})
								return;
						   }

						  this.setState ({showCancel: value}, function(){
							    if(value == true){
									this.interval;

								}


                            }.bind(this));



					  }).done();

					  AsyncStorage.getItem(myAppConst.PUNCH_IN_TIME).then((value) => {


						   if(value != null){
						  this.setState ({punchintime: value}, function(){
			                 //console.log('value time', value)


                            }.bind(this));
						   }


					  }).done();


					   AsyncStorage.getItem(myAppConst.PUNCH_IN_ID).then((value) => {


						   if(value != null){
						  this.setState ({punchinId: value}, function(){
			                // console.log('pnchinid', value)


                            }.bind(this));
						   }


					  }).done();


					   AsyncStorage.getItem(myAppConst.DISTANCE_TRAVELLED).then((value) => {


						   if(value != null){
						  this.setState ({distanceTravelled: parseFloat(value)}, function(){
			                 //console.log('pnchinid', parseFloat(value))


                            }.bind(this));
						   }else{

						   }


					  }).done();

					    AsyncStorage.getItem(myAppConst.LATITUDE_DATA).then((value) => {


						   if(value != null){

							//console.log('parse lat', parseFloat(value))
						  this.setState ({latitude: parseFloat(value)}, function(){
			                 //console.log('latitude', value)


                            }.bind(this));
						   }


					  }).done();

					  AsyncStorage.getItem(myAppConst.LONGITUDE_DATA).then((value) => {


						   if(value != null){
							 // console.log('parse lang', parseFloat(value))
						  this.setState ({longitude: parseFloat(value)}, function(){
			                 //console.log('longitude', value)


                            }.bind(this));
						   }


					  }).done();


					  this.getcurrentLocation();





}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
	  this.timerenable = false;

    //clearInterval(this.interval);
    //this.watchId.remove()

}





		getMapRegion = () => ({
  latitude: this.state.latitude,
  longitude: this.state.longitude,
  latitudeDelta: LATITUDE_DELTA,
  longitudeDelta: LONGITUDE_DELTA
});


		handleBackButtonClick() {

		//BackgroundTask.finish()
		//clearInterval(this.interval)
    this.props.navigation.goBack(null);



	//this.props.navigation.closeDrawer();


    return true;
}


handleRetailerClick() {

//BackgroundTask.finish()
//clearInterval(this.interval)
this.props.navigation.navigate('RetailerListSales');



//this.props.navigation.closeDrawer();


return true;
}


calcDistance = newLatLng => {
  const { prevLatLng } = this.state;




var gedist=  geolib.getDistance(
    {latitude: 30.7082, longitude:76.6917},
    {latitude: newLatLng.latitude, longitude: newLatLng.longitude}
);

console.log('gedist', (gedist/1000));
var kmgedistance = gedist/1000;





  //console.log('distance travelled by user'+" ---"+ kmgedistance+"--"+ gedist)
 // console.log('pervious lat'+" ---"+ prevLatLng.latitude)
 // console.log('new lat '+" ---"+ newLatLng.latitude)

    return kmgedistance;



};



  async  getPunhinId(){
try{
let location = await Location.getCurrentPositionAsync({});	

         var today = new Date();
				 var date=today.getDate() + "-"+ (today.getMonth()+1) +"-"+ today.getFullYear();
				// console.log('date=='+date);



	  let formData = new FormData();



	 formData.append('uid',  this.state.userId);
	  formData.append('date',  date);
	   formData.append('status',  0);



 // console.log(formData);

  return fetch('https://mypledgeapp.com/trackeradd',{
  method: 'POST',
  headers : {
'Accept': 'application/json',

 'Content-Type': 'multipart/form-data',
},
  body: formData,
  }).then((response) => response.json())
    .then((responseJson) => {
	  this.setState({isLoading:true})
	  //console.log("response", responseJson)
	   this.setState({isLoading:false})



    if(responseJson.success == true){

			 this.interval;


			this.setState ({punchinId: responseJson.data.id+""}, function(){
			                  //alert(this.state.full_code+"");
							  this.GetTime();
							  this.setState({
									showCancel: true
								});
                            ToastAndroid.showWithGravity(
										  'User punch in Successfully',
										  ToastAndroid.SHORT,
										  ToastAndroid.CENTER,
										);

										AsyncStorage.setItem(myAppConst.PUNCH_IN_ID, responseJson.data.id+"");
										AsyncStorage.setItem(myAppConst.TRACKER_ON_OFF, true+"");
										AsyncStorage.setItem(myAppConst.PUNCH_IN_TIME, this.state.punchintime+"");

							           //this.punchIn();

                            }.bind(this));

		}else{

			 this.interval;
			this.setState ({punchinId: responseJson.data.id+""}, function(){
			                  //alert(this.state.full_code+"");
							  this.GetTime();
							  this.setState({
									showCancel: true
								});
                            ToastAndroid.showWithGravity(
										  'User punch in Successfully',
										  ToastAndroid.SHORT,
										  ToastAndroid.CENTER,
										);

										AsyncStorage.setItem(myAppConst.PUNCH_IN_ID, responseJson.data.id+"");
										AsyncStorage.setItem(myAppConst.TRACKER_ON_OFF, true+"");
										AsyncStorage.setItem(myAppConst.PUNCH_IN_TIME, this.state.punchintime+"");

							           //this.punchIn();

                            }.bind(this));

			//alert(responseJson.message);

		}
  }).catch(err => {
    console.log(err)
	 this.setState({isLoading:false})
    alert(err);
	  this.setState({punchinenable:false})

  }) ;

}
catch (e) {
	console.log('tracker adde ',e.message);
  alert(e.message);
}
   }


 sendformDataLocation( lat, lng, total_km, retailerId){



	/*  this.setState({isLoading:true})
	 this.setState ({isWebServiceCall: true}, function(){
			                  //alert(this.state.full_code+"");


                            }.bind(this)); */

	 let formData = new FormData();



	        formData.append('tid',  this.state.punchinId);


		   formData.append('long', lng);
		   formData.append('lat', lat);

		   formData.append('retailer_id', retailerId);
		   formData.append('total_km', '');
		   formData.append('status', 0);


  
  //console.log(formData);

  return fetch('https://mypledgeapp.com/trackerdetailadd',{
  method: 'POST',
  headers : {
'Accept': 'application/json',

 'Content-Type': 'multipart/form-data',
},
  body: formData,
  }).then((response) => response.json())
    .then((responseJson) => {
	//console.log('-----------------',responseJson);
this.setState({dism:responseJson.data.total_km});
	 // console.log("response image", responseJson.data.total_km)
	  //console.log("response image", responseJson)
	  /*  this.setState({isLoading:false})
	    this.setState ({isWebServiceCall: false}, function(){
			                  //alert(this.state.full_code+"");


                            }.bind(this)); */
    if(responseJson.success == true){

		/*  ToastAndroid.showWithGravity(
										  responseJson.message,
										  ToastAndroid.SHORT,
										  ToastAndroid.CENTER,
										); */
			//alert(responseJson.message)

		var dist = 	parseFloat(this.state.distanceTravelled).toFixed(2)
			//console.log('distance', dist);
			  AsyncStorage.setItem(myAppConst.DISTANCE_TRAVELLED, total_km+"");
			  lat, lng,
			   AsyncStorage.setItem(myAppConst.LATITUDE_DATA, lat+"");
			   AsyncStorage.setItem(myAppConst.LONGITUDE_DATA, lng+"");


				var count = this.trackcountnum+1;
				this.trackcountnum = count;
				//console.log('this.trackcountnum', this.trackcountnum)



		}else{
           console.log('....---',responseJson.message);
			alert(responseJson.message);

		}



  }).catch(err => {
    console.log(err)
	 this.setState({isLoading:false})
    alert(err);
	this.setState ({isWebServiceCall: false}, function(){
			                  //alert(this.state.full_code+"");


                            }.bind(this));

  }) ;




 }


 getcurrentLocation(){


	 Permissions.askAsync(Permissions.LOCATION)
    .then( response => {
      if(response.status === 'granted') {
        //console.log('Starting watchPositionAsync')

	     this.watchID = Location.watchPositionAsync({
          enableHighAccuracy: false,
          distanceInterval: 500,
          timeInterval: 5000,
        },position => {


      const { coordinate, routeCoordinates, distanceTravelled } =   this.state;
      const { latitude, longitude} = position.coords;

      const newCoordinate = {
       latitude,
        longitude
      };
      if (Platform.OS === "android") {
        if (this.marker) {

		  coordinate.timing(newCoordinate).start();
         }
       } else {
         coordinate.timing(newCoordinate).start();
       }


	   this.setState({movinglatitude:latitude})
	   this.setState({movinglongitude:longitude})





	   this.setState({
         latitude,
         longitude,

         routeCoordinates:[],
         distanceTravelled:0,


         prevLatLng: newCoordinate,
       })


     },
     error => console.log(error),
     { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 }
  );

	  } else {
        console.log('Error in getLocationAsync: Permission to access location was denied')
      }
    })
    .catch( error => console.log('Error in componentWillMount: ', error.message))
.done()


 }


 UserlocationChanged = async() => {
	let llLoc = await Location.getCurrentPositionAsync({});
	//alert(JSON.stringify(llLoc));
	var iniLong = llLoc.coords.longitude;
	var iniLat = llLoc.coords.latitude;
    region = {
      latitude: iniLat,
      longitude: iniLong,
      latitudeDelta: LATITUDE_DELTA,
	  longitudeDelta: LONGITUDE_DELTA
    }
	if(this.state.ready) {
		 setTimeout(() => this.map.animateToRegion(region), 10);
	}
}


	  render() {
		//alert(this.state.dism);
		return (
		  <View style={styles.container}>

		   <Loader
         loading={this.state.isLoading} />

		    <View style={{flexDirection:'column',height: 70,backgroundColor:'#fab003',
	           justifyContent:'center',
			   shadowColor: '#e3e3e3',
									shadowOffset: { height: 3, width: 3 },
									shadowOpacity: 0.5,
									shadowRadius: 1,
									elevation: 2,

			   }}>

					<View style={{ flex:2,

					}}>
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


				 <Text style={{textAlign:'center', color:'#525252',fontSize:14,fontFamily:'museo700-regular-webfont', marginBottom:20 }}>{this.state.currendate}</Text>

				       <View style={{flex: 1, flexDirection:'row', alignItems:'center', justifyContent:'center',marginTop:20}}>


							{(!this.state.showCancel && this.state.datalocation.length>0) &&
							<View
							style = {{flexDirection:'column', alignItems:'center', justifyContent :'center', marginRight:10, width:100,


							height:80,
							}}
							>

							<TouchableOpacity
							disabled={this.state.punchinenable}
							  style={styles.punchin}
							  onPress={this.getPunhinId}
							  underlayColor='#ba2123'
							  >
								<Text style={styles.submitText}>{myConstClass.field_map_punchin}</Text>
					   </TouchableOpacity>
					   <Text style={{textAlign:'center', color:'#525252', marginTop:7, fontSize:11,fontFamily:'museo300-regular-webfont'}}></Text>
					   </View>
							}

						{this.state.showCancel &&
					   <View
							style = {{flexDirection:'column', alignItems:'center', justifyContent :'center', marginRight:10, width:100,
							height:80,
							marginLeft:20,
							}}
							>
						<View

						style = {{   width:300, alignItems:'center', flexDirection:'row', justifyContent:'center', paddingLeft:40}}
						>
					    <TouchableOpacity
							  style={styles.punchout}
							  onPress={this.removelocationUpdates}
							  underlayColor='#ff0000'>
								<Text style={styles.submitText}>{myConstClass.field_map_punchout}</Text>

					   </TouchableOpacity>

						<TouchableOpacity

							  style={{marginLeft: 26}}
							  onPress={this.UserlocationChanged}
							  underlayColor='#ba2123'
							  >
								<Image
									  style = {{height:32, width:35,  alignItems:'center'}}
									 source={require('../../assets/loca_user.png')}
								 />

						</TouchableOpacity>
						</View>

					    <Text style={{textAlign:'center', color:'#525252', marginTop:7, fontSize:11,fontFamily:'museo300-regular-webfont'}}>{this.state.punchintime}</Text>

					   </View>
						}
				   </View>
		 </View>

				 {false &&

					 <View>
				 <Text style={{textAlign:'center', color:'#525252',  marginTop:15,fontSize:15,fontFamily:'museo100-regular-webfont'}}>{myConstClass.distance_covered}</Text>

				  <Text style={{textAlign:'center', color:'#525252', marginTop:7, fontSize:18,fontFamily:'museo700-regular-webfont'}}>{parseFloat(this.state.distanceTravelled).toFixed(2)}km</Text>
				  </View>
				 }

				   <Text style={{textAlign:'center', color:'#525252', marginTop:7, fontSize:18,fontFamily:'museo700-regular-webfont'}}>Number of retailers: {this.state.datalocation.length}</Text>
				    {this.state.dism != undefined &&
				   <View>
				   {this.state.dism != '' &&
					   <Text style={{textAlign:'center', color:'#525252', marginTop:7, fontSize:18,fontFamily:'museo700-regular-webfont'}}>Distance: {this.state.dism}km</Text>
				   }
				   </View>
					}


				 <MapView
				  ref={ map => { this.map = map }}
				  minZoomLevel={12}  // default => 0
                  maxZoomLevel={19}
				  showsUserLocation={true}
				  showsMyLocationButton={true}
				  followUserLocation={true}
				  onMapReady={this.onMapReady}
				  style={{ flex: 1, marginTop:20, marginBottom: this.state.marginBottom}}
				  //onRegionChangeComplete={this.UserlocationChanged}
				  initialRegion={this.getMapRegion()}
				>
				<Polyline
				coordinates={[
				...this.state.coords1,
				]}
				strokeWidth={7}
				strokeColor='#4285F4'
				/>
					 {this.state.datalocation.map( (marker, key) => (
				 <View
				 key = {key}
				 >
				  <Marker.Animated
					ref={marker => {
					  this.marker = marker;
					}}
					title = {marker.shop_name}
					coordinate={marker.coordinates}
					image = {require('../../assets/addressone.png')}
				  >
				  </Marker.Animated>

				 </View>
				  ))}
				</MapView>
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


	 paddingVertical:20,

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
	 height:45,
	 width:150,
    marginRight:10,
    marginLeft:10,
    marginTop:20,
    paddingTop:10,
    paddingBottom:10,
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
  }
	});
