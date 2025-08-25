	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView , BackHandler, Picker,DatePickerAndroid, Alert,AsyncStorage,ToastAndroid, KeyboardAvoidingView  ,Dimensions} from 'react-native';
	import {  Notifications } from 'expo';
	import { Dropdown } from 'react-native-material-dropdown';
    import * as myConstClass from '../EnConstant';
	import * as myAppConst from '../AppConstants';
	import { StackActions, NavigationActions } from 'react-navigation';
import * as ImagePicker from 'expo-image-picker';
import * as Permissions from 'expo-permissions';
	import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
	import Loader from '../loader';
	import LoaderLocation from '../loaderlocation';
	// import Moment from 'moment';
	import Constants from 'expo-constants';
import * as Location from 'expo-location';
	import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
	const homePlace = { description: 'Home', geometry: { location: { lat: 48.8152937, lng: 2.4597668 } }};
    const workPlace = { description: 'Work', geometry: { location: { lat: 48.8496818, lng: 2.2940881 } }};
	  
		const deviceWidth = Dimensions.get('window').width;
		const deviceHeight = Dimensions.get('window').height;
	export default class EditProfile  extends React.Component {

		static navigationOptions = {
		title: '',
		 header: null,
	  };


	   constructor(props) {
		    super(props);
			this.constdistrict = [];
			this.constcity = [];

		    this.state= { myprofiletext: 'My Profile',
			name:'Teena Malhotra',
			edit_profile:'Edit Profile',
			updatetext: 'UPDATE',
			full_name:'Full Name',
			full_name_placeholder:'Your full name',
			contact_number:'Contact Number',
			contact_number_placeholder:'Your contact number',


			paytm_number:'Paytm Number',
			paytm_number_placeholder:'Your paytm number',
			email_address:'Email Address',
			email_address_placeholder:'Your email address',



			date_of_birth:'Date of Birth',
			date_of_birth_placeholder:'Your date of birth',
			Anniversary_date:'Anniversary date',
			Anniversary_date_placeholder:'Your anniversary date',

			shop_name:'Shop Name',
			shop_name_placeholder:'Your shop name',

			gst:'GST',
			gst_placeholder:'Your gst number',

			address:'Address',
			address_placeholder:'Your permanent address',

			state:'State',
			state_placeholder:'State',

			district:'District',
			district_placeholder:'District',

			city:'City',
			city_placeholder:'City',

			pincode:'Pincode',
		    pincode_placeholder:'Enter your pincode',

			state_array : [ ],
			district_array:[ ],
			city_array : [ ],

			         imageurl:'https://mypledgeapp.com/',
                     fullname:'',
					 phone:'',
					paytmnumber:'',
					emailid:'',
					anniversarydate:'',
					birthdate:'',
					shopname:'',
					gstnumber:'',
					completeaddress:'',
					pincodename:'',
					userId:'',
					cityname:'',
					districtname:'',
					statename:'',
					ProfileObject:'',

					imagetype:'',
					filename:'',
					loginenable: false,
					isLoading: false,
					StateList:[],

			       statecurrentLabel: 'Select Your State',
                    stateitm: "",


					districtList:[],
					 districtcurrentLabel: 'Select Your District',
                    distitm: "",

					CityList:[],
					 citycurrentLabel: 'Select Your City',
                    cityitm: "",
					user_role :'',
					latitude: '',
			longitude: '',
            locationaddress:'',
             redirectvalue:0,


			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this._upload = this._upload.bind(this);
			this.sendformData = this.sendformData.bind(this);
			this.checkMultiPermissions = this.checkMultiPermissions.bind(this);

			this.selectBirthDate = this.selectBirthDate.bind(this);
			this.selectAnniversaryDate = this.selectAnniversaryDate.bind(this);

			this.selectPicker = this.selectPicker.bind(this);
			this._uploadCamera = this._uploadCamera.bind(this);

			this.getState = this.getState.bind(this);

			this.getDistrict = this.getDistrict.bind(this);
			this.getCity = this.getCity.bind(this);
			this.pickerChangeDistrict = this.pickerChangeDistrict.bind(this);
			this.pickerChangeCity = this.pickerChangeCity.bind(this);
			this.pickerChangeState = this.pickerChangeState.bind(this);
			this.locationcurrent = this.locationcurrent.bind(this);
			this.setdata = this.setdata.bind(this);
			this.setprofiledata = this.setprofiledata.bind(this);
			this.fetchApiData = this.fetchApiData.bind(this);
	   }

		static navigationOptions = ({ navigation, screenProps }) => ({
                  //drawerLockMode: 'locked-closed'
});


		 _handleNotification = (notification) => {


	try{

		console.log('data android home', notification)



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

async componentWillMount() {
	
	

			const { navigation } = this.props;
			let { status } = await Permissions.askAsync(Permissions.LOCATION);
    if (status !== 'granted') {
      this.setState({
        errorMessage: 'Permission to access location was denied',
      });
    }

    let location = await Location.getCurrentPositionAsync({});
    console.log(location);
	  this.focusListener = navigation.addListener("didFocus", () => {
       this._notificationSubscription = Notifications.addListener(this._handleNotification);
    });
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);



	 AsyncStorage.getItem(myAppConst.USER_ROLE).then((value) => {



						  this.setState({user_role: value})
						  
						  
						  
						  AsyncStorage.getItem(myAppConst.REDIRECT).then((value1) => {

											 this.setState({redirectvalue: value1+""})
											 if(value1 == 0){

												 console.log('riderctvalue', value1)

												  this.fetchApiData();

											 }else{

												  var ProfileObject = this.props.navigation.state.params.profileobject;
												  this.setprofiledata(ProfileObject);
											 }




														});
 
						  

						  


					  }).done();

	var objdistrict = {'id': -6, 'name':'-- Select Distrcit--'}
	  var objcity = {'id': -6, 'name':'-- Select City--'}

	  this.constdistrict.push(objdistrict);
	  this.constcity.push(objcity);

	  this.setState({districtList: this.constdistrict}, function(){
			}.bind(this));

	 this.setState({CityList: this.constcity}, function(){
			}.bind(this));

	  AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                             console.log("userId=="+value,this.state.userId+"")

                            }.bind(this));


					  }).done();

	//this.locationcurrent();
}


setprofiledata(prfobject){


	 var ProfileObject=  prfobject
	console.log('profile object', ProfileObject);

	 this.setState({userId: ProfileObject.uid}, function(){
			}.bind(this));
	 this.setState({imageurl: ProfileObject.image}, function(){
			}.bind(this));

			this.setState({fullname:   ProfileObject.full_name.charAt(0).toUpperCase() + ProfileObject.full_name.slice(1)}, function(){
			}.bind(this));

			this.setState({phone: ProfileObject.contact_number}, function(){
			}.bind(this));

			 this.setState({paytmnumber: ProfileObject.paytm_number}, function(){
			}.bind(this));

			this.setState({emailid: ProfileObject.email}, function(){
			}.bind(this));


			if(ProfileObject.anniversary_date == 'N/A'){
				ProfileObject.anniversary_date = ''
			}

			this.setState({anniversarydate: ProfileObject.anniversary_date}, function(){
			}.bind(this));


			if(ProfileObject.dob == 'N/A'){
				ProfileObject.dob = ''
			}

			this.setState({birthdate: ProfileObject.dob}, function(){
			}.bind(this));


			if(ProfileObject.shop_name != null && ProfileObject.shop_name.length >0){
				this.setState({shopname: ProfileObject.shop_name.charAt(0).toUpperCase() + ProfileObject.shop_name.slice(1) }, function(){
			}.bind(this));
			}else{
				this.setState({shopname: '' }, function(){
			}.bind(this));
			}


			if(ProfileObject.gst_number != 'null'){
			this.setState({gstnumber: ProfileObject.gst_number}, function(){
			}.bind(this));
			}else{
				this.setState({gstnumber: ''}, function(){
			}.bind(this));
			}

			this.setState({cityname: ProfileObject.city}, function(){
			}.bind(this));

			this.setState({districtname: ProfileObject.district}, function(){
			}.bind(this));

			this.setState({statename: ProfileObject.state}, function(){
			}.bind(this));




			if(ProfileObject.address != 'null'){

			 this.setState({completeaddress: ProfileObject.address}, function(){
			}.bind(this));
			}else {
				this.setState({completeaddress: ''}, function(){
			}.bind(this));

			}

		this.locationRef.setAddressText(this.state.completeaddress)


			if(ProfileObject.pin_code != 'null'){

			this.setState({pincodename: ProfileObject.pin_code}, function(){
				this.getState();
			}.bind(this));
			}else{
				this.setState({pincodename: ''}, function(){
				this.getState();
			}.bind(this));
			}

  }



  fetchApiData(){
		 this.setState({isLoading:true})

		  let urllocal= null;

		 if(this.state.user_role == '4'){
			  urllocal = myAppConst.BASE_URL+'getstocker/'+this.state.userId;
		 }
		 else if(this.state.user_role == '5'){
			  urllocal = myAppConst.BASE_URL+'getcfs/'+this.state.userId;
		 }else if(this.state.user_role == '6'){
			  urllocal = myAppConst.BASE_URL+'getdistributor/'+this.state.userId;
		 }

		 console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		 this.setState({isLoading:false})
		if(responseJson.status == true){

			console.log(responseJson)
			 let data = responseJson.data;

			 this.setprofiledata(data)



		}else{
			alert('User is not Authorised')
		}
      console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	   this.setState({isLoading:false})
    });
	}



getState = async () => {

	 let urllocal = 'https://mypledgeapp.com/allstates';

		 console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {

		if(responseJson.status == true){

			console.log('state data', responseJson.data)

			if(this.state.statename == 'N.A'){
					var arrstate = [];
						var obj = {'id':  -6, 'name':'--Select State--'}
						arrstate.push(obj)


					responseJson.data.map( (v,i)=>{

						  console.log('matched state out', this.state.statename +"---"+ v.name )

								   var obj1 = {'id':  v.id, 'name':v.name}
									 arrstate.push(obj1)

						 })



						 this.setState({StateList:  arrstate}, function(){



							}.bind(this));

				}else{


					var arrstate = [];
						var obj = {'id':  -6, 'name':'--Select State--'}
						arrstate.push(obj)


					responseJson.data.map( (v,i)=>{

						  console.log('matched state out', this.state.statename +"---"+ v.name )

								   var obj1 = {'id':  v.id, 'name':v.name}
									 arrstate.push(obj1)

						 })



						 this.setState({StateList:  arrstate}, function(){

							responseJson.data.map( (v,i)=>{
							if(this.state.statename == v.name ){

											   console.log('matched state', this.state.statename +"---"+ v.name )

										   this.setState({statecurrentLabel: v.name }, function(){
											}.bind(this));

											this.setState({stateitm: v.id }, function(){
												//alert(this.state.stateitm)
												this.getDistrict(v.id)

											}.bind(this));
										}


									 })

							}.bind(this));

				}



			//this.onPhoneComplete()
		}else{

			this.setState({isLoading:false})
			alert('User is not Authorised')
		}
      console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });


};


getDistrict = async (dataId) => {

	let urllocal = 'https://mypledgeapp.com/getlocationdata/'+dataId;

		 console.log('url local district', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {

		if(responseJson.status == 1){

			console.log('district data ', responseJson.data)
			var arrdist = [];
						var obj = {'id':  -6, 'name':'--Select District--'}
						arrdist.push(obj)


					responseJson.data.map( (v,i)=>{



								   var obj1 = {'id':  v.id, 'name':v.name}
									 arrdist.push(obj1)

						 })




			this.setState({districtList: arrdist}, function(){

			}.bind(this));







			 responseJson.data.map( (v,i)=>{
								 if(this.state.districtname == v.name ){


								   this.setState({districtcurrentLabel: v.name }, function(){
									}.bind(this));

									this.setState({distitm: v.id }, function(){
										//alert(this.state.stateitm)
										this.getCity(v.id)

									}.bind(this));
								}





						 })

			//this.onPhoneComplete()
		}else{

			this.setState({isLoading:false})
			alert('User is not Authorised')
		}
      console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });

};



getCity = async (dataId) => {

	let urllocal = 'https://mypledgeapp.com/getlocationdata/'+dataId;

		 console.log('url local city', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {

		if(responseJson.status == 1){

			console.log('city data', responseJson.data)


			var arrcity = [];
						var obj = {'id':  -6, 'name':'--Select City--'}
						arrcity.push(obj)


					responseJson.data.map( (v,i)=>{



								   var obj1 = {'id':  v.id, 'name':v.name}
									 arrcity.push(obj1)

						 })


			this.setState({CityList: arrcity}, function(){


			}.bind(this));


		responseJson.data.map( (v,i)=>{


								 if(this.state.cityname == v.name ){


								   this.setState({citycurrentLabel: v.name }, function(){
									}.bind(this));

									this.setState({cityitm: v.id }, function(){
										//alert(this.state.stateitm)


									}.bind(this));
								}





						 })

			//this.onPhoneComplete()
		}else{

			this.setState({isLoading:false})
			alert('User is not Authorised')
		}
      console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });

};


pickerChangeState(value,index){


	  if(index == 0){

		 this.setState({stateitm: ''}, function(){
				//alert(this.state.stateitm)

			}.bind(this));


					 this.setState({


		   districtcurrentLabel : '',
			distitm: ''

		   })


		   this.setState({


			citycurrentLabel: '',
			cityitm: ''

		   })


		   var objdistrict = {'id': -6, 'name':'-- Select Distrcit--'}
	  var objcity = {'id': -6, 'name':'-- Select City--'}

	  this.constdistrict = []
	   this.constcity = []

	  this.constdistrict.push(objdistrict);
	  this.constcity.push(objcity);

	  this.setState({


			districtList:  this.constdistrict


		   })

		    this.setState({


			CityList:  this.constcity

		   })





	  }else{


	  this.state.StateList.map( (v,i)=>{




  if( index == i ){
	      console.log('getDistrict call')

           console.log("loc name",v.name)


		   this.setState({statecurrentLabel: value}, function(){
			}.bind(this));

			this.setState({stateitm: value}, function(){
				//alert(this.state.stateitm)
				this.getDistrict(value);
			}.bind(this));



  }

 })
	  }



 }






 pickerChangeDistrict(value,index){

	if(index == 0){




	         var objcity = {'id': -6, 'name':'-- Select City--'}
			var objdistrict = {'id': -6, 'name':'-- Select Distrcit--'}



		   this.setState({


			citycurrentLabel: '',
			cityitm: ''

		   })




		  this.constcity = [];



	  this.constcity.push(objcity);

	  this.setState({


			CityList: this.constcity

		   })


		this.setState({


   districtcurrentLabel : objdistrict.name,
    distitm: objdistrict.id

   })

	}

	else{



	  this.state.districtList.map( (v,i)=>{

     if( index == i ){
           console.log("loc name",v.name)
    this.setState({


   districtcurrentLabel : value,
    distitm: value

   })

  }


 })

 this.getCity(value);
 }

 }


 pickerChangeCity(value,index){

	  this.state.CityList.map( (v,i)=>{

  if( index == i ){
           console.log("loc name",v.name)
    this.setState({


    citycurrentLabel: value,
    cityitm: value

   })

  }

 })


 }





  selectPicker()  {
   Alert.alert(
  'Choose',
  'Media Chooser',
  [


     {text: 'Camera', onPress: () => this._uploadCamera(), style: 'cancel'},
    {text: 'Gallery', onPress: () =>this._upload()},
  ],
  { cancelable: true }
  )
}

  selectBirthDate = async () => {
  try {
    const {
      action, year, month, day,
    } = await DatePickerAndroid.open({
    date: new Date(),
   DateText: 'DD-MMM-YYYY'
    });
    if (action !== DatePickerAndroid.dismissedAction) {
		 console.log('date action', day+""+(month+1)+"-"+year)

			this.setState({birthdate: day+"-"+(month+1)+"-"+year}, function(){
			}.bind(this));

    }
  } catch ({ code, message }) {
    console.warn('Cannot open date picker', message);
  }
};



  selectAnniversaryDate= async () => {
  try {
    const {
      action, year, month, day,
    } = await DatePickerAndroid.open({
    date: new Date(),
   DateText: 'DD-MMM-YYYY'
    });
    if (action !== DatePickerAndroid.dismissedAction) {
		 console.log('date action', day+""+(month+1)+"-"+year)

		 this.setState({anniversarydate: day+"-"+(month+1)+"-"+year}, function(){
			}.bind(this));


    }
  } catch ({ code, message }) {
    console.warn('Cannot open date picker', message);
  }
};



componentDidMount(){


	
 
 


}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}

async _upload() {





				let result = await ImagePicker.launchImageLibraryAsync({
					   exif: true,
					   //allowsEditing: true,
					  // base64: true,
					   quality: 1,
					   aspect: [4, 3],

					 });

					 console.log('result ', result);

					 if (result.cancelled) {
						 console.log('cancelled ', result);
					   return;
					 }


					 console.log(result);
				  let localUri = result.uri;

				  let filename = localUri.split('/').pop();
				  let match = /\.(\w+)$/.exec(filename);
				  let type = match ? 'image/${match[1]}' : 'image';
				  this.setState({imageurl: localUri}, function(){
							}.bind(this));
				  var photo = {
				   uri: result.uri,
					type: result.type,
					name: result.uri.fileName,
				}
				console.log(photo);

				this.setState({imagetype: result.type}, function(){
							}.bind(this));

							this.setState({filename: result.name}, function(){
							}.bind(this));


}

async _uploadCamera() {


	const { status } = await Permissions.askAsync(Permissions.CAMERA, Permissions.CAMERA_ROLL );

			if (status === 'granted') {
				let result = await ImagePicker.launchCameraAsync({
					   exif: true,
					   //allowsEditing: true,
					  // base64: true,
					   quality: 1,
					   aspect: [4, 3],

					 });

					 console.log('result ', result);

					 if (result.cancelled) {
						 console.log('cancelled ', result);
					   return;
					 }


					 console.log('camera result===',result.uri);
				  let localUri = result.uri;

				  let filename = localUri.split('/').pop();
				  let match = /\.(\w+)$/.exec(filename);
				  let type = match ? 'image/${match[1]}' : 'image';
				  this.setState({imageurl: localUri}, function(){
							}.bind(this));
				  var photo = {
				   uri: result.uri,
					type: result.type,
					name: result.uri.fileName,
				}
				console.log(photo);

				this.setState({imagetype: result.type}, function(){
							}.bind(this));

							this.setState({filename: result.name}, function(){
							}.bind(this));




	}







}



		handleBackButtonClick() {
			//alert(this.state.redirectvalue)
    if(this.state.redirectvalue == 1){
				  this.props.navigation.state.params.onSelect('status');
             this.props.navigation.goBack( );


			//this.handleBackButtonClick();

			}else{
				 Alert.alert(
					  'Prompt',
					  myConstClass.profile_popup,
					  [



						{text: 'Ok', onPress: () =>''},
					  ],
					  { cancelable: false }
					  )
			}
    return true;
}


async checkMultiPermissions() {

  
  const { status, expires, permissions } = await Permissions.getAsync(Permissions.CAMERA, Permissions.READ_EXTERNAL_STORAGE, Permissions.WRIRE_EXTERNAL_STORAGE )
  if (status !== 'granted') {
    alert('Hey! You heve not enabled selected permissions');
	this._upload() ;
  }
}

 sendformData(){


	 if(this.state.fullname == ''){

		 alert('Please input full name');
		 return;
	 }


	 if(this.state.phone == ''){

		 alert('Please input contact number');
		 return;
	 }

	 if(this.state.paytmnumber == '' || this.state.paytmnumber == null){

		 alert('Please input paytm number');
		 return;
	 }

	 if(this.state.birthdate == '' || this.state.birthdate == null){

		 alert('Please select birthdate ');
		 return;
	 }

	 if(this.state.anniversarydate == '' || this.state.anniversarydate == null){

		 alert('Please select anniversarydate ');
		 return;
	 }

	 if(this.state.shopname == '' || this.state.shopname == null){

		 alert('Please input shopname ');
		 return;
	 }

	 if(this.state.gstnumber == '' || this.state.gstnumber == null){

		 alert('Please input gst number ');
		 return;
	 }

	 if(this.state.completeaddress == '' || this.state.completeaddress == null){

		 alert('Please input address');
		 return;
	 }

	 if(this.state.stateitm == '-6' || this.state.stateitm == '' ){

		 alert('Please select state');
		 return;
	 }


	  if(this.state.distitm == '-6' || this.state.distitm == '' ){

		 alert('Please select district');
		 return;
	 }


	  if(this.state.cityitm == '-6' || this.state.cityitm == '' ){

		  alert('Please select city');
		  return;
	 }

	 if(this.state.pincodename == '' || this.state.pincodename == null){

		 alert('Please input pincode');
		 return;
	 }


	 this.setState({isLoading:true})
	 let formData = new FormData();

	 if(this.state.imagetype == ''){
		 formData.append('photo', '');
	 }else{
		  formData.append('photo', { uri: this.state.imageurl, name: 'image.jpg',type: 'image/jpg'});
	 }

	  this.setState({loginenable:true})

	//  Moment.locale('en');
    var dtbirth = this.state.birthdate;

	// var mybtdate = Moment(dtbirth).format('DD-MM-YYYY')

	if(mybtdate == 'Invalid date'){
		 dtbirth = this.state.birthdate;
	}else{
		//  dtbirth = mybtdate;
	}


	var anndate = this.state.anniversarydate;
	// var anbdate = Moment(anndate).format('DD-MM-YYYY')

	if(anbdate == 'Invalid date'){
		 anndate = this.state.anniversarydate;
	}else{
		 anndate = anbdate;
	}




	console.log('mydateofbirth', mybtdate);

	 formData.append('uid',  this.state.userId);
	  formData.append('full_name', this.state.fullname);
	   formData.append('contact_number', this.state.phone);
	    formData.append('paytm_number',this.state.paytmnumber);
		 formData.append('dob', dtbirth);
		  formData.append('anniversary_date', anndate);
		   formData.append('shop_name', this.state.shopname);
		    formData.append('gst_number', this.state.gstnumber);
			 formData.append('address', this.state.completeaddress);
			  formData.append('city', this.state.cityitm);
			   formData.append('district', this.state.distitm);
			    formData.append('state', this.state.stateitm);
				 formData.append('pin_code',this.state.pincodename );
				  formData.append('email', "");
				   formData.append('lat',this.state.latitude);
				   formData.append('long',this.state.longitude);


  console.log(formData);

      let urllocal ;
   if(this.state.user_role == '4'){
			  urllocal = myAppConst.BASE_URL+'updatestocker';
		 }
		 else if(this.state.user_role == '5'){
			  urllocal = myAppConst.BASE_URL+'updatecf';
		 }else if(this.state.user_role == '6'){
			  urllocal = myAppConst.BASE_URL+'updatedistributor';
		 }

  console.log('url', urllocal);
  return fetch(urllocal,{
  method: 'POST',
  headers : {
'Accept': 'application/json',

 'Content-Type': 'multipart/form-data',
},
  body: formData,
  }).then((response) => response.json())
    .then((responseJson) => {

	  console.log("response image", responseJson)
	   this.setState({isLoading:false})
    if(responseJson.status == true){
			 ToastAndroid.showWithGravity(
										  responseJson.data,
										  ToastAndroid.SHORT,
										  ToastAndroid.CENTER,
										);

			//AsyncStorage.removeItem(myAppConst.REDIRECT)

			 AsyncStorage.setItem(myAppConst.REDIRECT, 1+"")

			this.setState({redirectvalue: 1+""})
			 //this.handleBackButtonClick()
			 //this.props.navigation.goBack(null)
			 const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'Drawer1' })],
								});
								this.props.navigation.dispatch(resetAction);






		}else{

			alert(responseJson.data);
			 this.setState({loginenable:false})
		}
  }).catch(err => {
    console.log(err)
	 this.setState({isLoading:false})
    alert(err);
	 this.setState({loginenable:false})
  }) ;


 }


 async locationcurrent(){
	  let { status } = await Permissions.askAsync(Permissions.LOCATION);

	 if( status === 'granted'){



		//this.setState({isLoading: true})
	Permissions.askAsync(Permissions.LOCATION)
    .then( response => {
      if(response.status === 'granted') {
        console.log('Starting watchPositionAsync')

	     this.watchID = Location.watchPositionAsync({
          enableHighAccuracy: false,
          distanceInterval: 500,
          timeInterval: 5000,
        },position => {


      const { latitude, longitude } = position.coords;

	   this.setState({

		   latitude,
		   longitude,

	   })
	   this.setState({isLoading: false})
	   console.log('lat', this.state.latitude)
	    console.log('lat', this.state.longitude)

				  var pos = {
			  lat: this.state.latitude,
			  lng: this.state.longitude
			};

		/*	fetch('https://maps.googleapis.com/maps/api/geocode/json?address=' + this.state.latitude + ',' + this.state.longitude + '&key=' + 'AIzaSyCeDmSnXbnJFnRU1dXys-yuOInebRr4bvc')
        .then((response) => response.json())
        .then((responseJson) => {
            console.log('ADDRESS GEOCODE is BACK!! => ' + responseJson.results[0].formatted_address);

			var addrss = []
			addrss = responseJson.results[0].formatted_address.split(",")

			if(addrss.length >4){

				this.setState({completeaddress: addrss[0]+", "+addrss[1]+ ", "+addrss[2]})

			}else{
				this.setState({completeaddress: responseJson.results[0].formatted_address})
			}


			this.locationRef.setAddressText(this.state.completeaddress)

			  var array = JSON.parse(JSON.stringify(responseJson.results[0]))
									console.log('ADDRESS GEOCODE is BACK!! => ' + array);
									   array.address_components.map((data,key)=>{

										           data.types.map((data1,key1)=>{

										            console.log('data1', data1)
										              if (data1 == "postal_code") {
														    console.log('data12 ', data1)
														    this.setState({pincodename: data.short_name})

														}


									              })



									   })


          })*/


     },
     error => {alert(error)
	  this.setState({isLoading: false})
	 },
     { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 }
  );

	  } else {
        console.log('Error in getLocationAsync: Permission to access location was denied')
      }
    })
    .catch( error => {alert(error)
	 this.setState({isLoading: false})
	})
.done()



}else{

	 console.log('Error in getLocationAsync: Permission to access location was denied')
}




 }

		setdata(details){

			 fetch('https://maps.googleapis.com/maps/api/geocode/json?address=' + details.geometry.location.lat + ',' + details.geometry.location.lng + '&key=' + 'AIzaSyCeDmSnXbnJFnRU1dXys-yuOInebRr4bvc')
								.then((response) => response.json())
								.then((responseJson) => {
									/* console.log('ADDRESS GEOCODE is BACK!! => ' + JSON.stringify(responseJson.results[0])); */
									 // this.locationRef.setAddressText(responseJson.results[0].formatted_address)
									  var array = JSON.parse(JSON.stringify(responseJson.results[0]))


									  console.log('array', responseJson.results[0].geometry)

									this.setState({latitude:responseJson.results[0].geometry.location.lat})
									this.setState({longitude:responseJson.results[0].geometry.location.lng})

									console.log('ADDRESS GEOCODE is BACK!! => ' + array);
									   array.address_components.map((data,key)=>{

										           data.types.map((data1,key1)=>{

										            console.log('data1', data1)
										              if (data1 == "postal_code") {
														    console.log('data12 ', data1)
														    this.setState({pincodename: data.short_name})

														}


									              })



									   })

								  })


		}


	  render() {


		return (
		  <View style={styles.container}>



		 <LoaderLocation
         loading={this.state.isLoading} />


		    <View style={{flexDirection:'column',height: 80,backgroundColor:'#fab003',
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


						  <View style={{ flex:8, flexDirection:'row', marginTop:20,


						  }}>
								  <TouchableOpacity activeOpacity={.5} onPress={this.handleBackButtonClick} style={{flex:1,alignItems:'flex-start',

								  }}>
									<Image
									  style = {{height:25, width:25, marginLeft: 5, marginTop: 5, alignSelf:'center'}}
									 source={require('../../assets/back.png')}
								 />
								</TouchableOpacity>



								<Text style={{flex:9, textAlign:'center', color:'#000000', fontSize: 18,  fontFamily:'museo900-regular-webfont',
								 paddingRight:10,
								paddingTop:5,
								}}>Edit Profile</Text>
						</View>

				</View>


				<KeyboardAwareScrollView ref='scroll' extraHeight={500} enableOnAndroid={true} keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.contentContainer}



>



							 <View
							 style = {{flexDirection:'row', marginTop:15, height:120 }}

							 >

							     <View style={{ alignItems:'center' , width:'100%'
										}}

										>


									<View
							  style = {{height:120, width:120, borderRadius: 60, overflow: 'hidden',borderColor:'#d3d3d3', borderWidth:0.5,position: 'absolute'}}


							 >
							  <TouchableOpacity activeOpacity={.5} onPress={this.selectPicker} >
									 <Image
									  style = {{height:120, width:120,borderColor:'#d3d3d3', borderWidth:0.5 }}
									 source={{uri:this.state.imageurl}}

								        />
										</TouchableOpacity>

										</View>

										<View
										style= {{position: 'absolute', left: 45, bottom: 0, flexDirection:'row', marginLeft:175, marginBottom:22}}

										>
										 <Image
									  style = {{height:34, width:34, }}
									 source={require('../../assets/camera.png')}
								        />

										<Text style={{color:'#969696', marginLeft:2 ,fontSize: 10, marginTop:12 ,fontFamily:'museo500-regular-webfont', }}>{myConstClass.change_profile_text}</Text>
									</View>
									</View>





							 </View>



								  <View
								  style = {styles.textInputContainer}

								  >



								      <View
								  style ={{flexDirection:'row', }}
								  >
								      <Text style={{color:'#000', fontSize: 14, height:20, marginLeft:5, marginTop:5,fontFamily:'museo700-regular-webfont'}}>{myConstClass.full_name} </Text>
									  <Text style={{color:'#ff0000', height:20, marginTop:5, marginLeft: 2}}>*</Text>

								  </View>

											  <TextInput
												  style={styles.inpText}
												  placeholder={myConstClass.full_name_placeholder}
												  onChangeText={(fullname) => this.setState({fullname})}
												  value={this.state.fullname}
												  />

												  <View
													  style ={{flexDirection:'row', }}
													  >
												  <Text style={{color:'#000', fontSize: 14, height:20, marginLeft:5, marginTop:5,fontFamily:'museo700-regular-webfont'}}>{myConstClass.contact_number}</Text>
												   <Text style={{color:'#ff0000', height:20, marginTop:5, marginLeft: 2}}>*</Text>

								                  </View>

											  <TextInput
												  style={styles.inpTextContact}
												  editable={false}
												  selectTextOnFocus={false}
												  placeholder={myConstClass.contact_number_placeholder}
												  onChangeText={(phone) => this.setState({phone})}
												  value={this.state.phone}
												  />

												<View
													  style ={{flexDirection:'row', }}
													  >
												  <Text style={{color:'#000', fontSize: 14, height:20, marginLeft:5, marginTop:5,fontFamily:'museo700-regular-webfont'}}>Paytm Number</Text>
												   <Text style={{color:'#ff0000', height:20, marginTop:5, marginLeft: 2}}>*</Text>

								                  </View>

											  <TextInput
												  style={styles.inpText}
												  maxLength={10}
												  keyboardType="phone-pad"
												  placeholder={myConstClass.paytm_number_placeholder}
												  onChangeText={(paytmnumber) => this.setState({paytmnumber})}
												  value={this.state.paytmnumber}
												  />




												 <View
													  style ={{flexDirection:'row', }}
													  >
												  <Text style={{color:'#000', fontSize: 14, height:20, marginLeft:5, marginTop:5,fontFamily:'museo700-regular-webfont'}}>{myConstClass.date_of_birth}</Text>
												   <Text style={{color:'#ff0000', height:20, marginTop:5, marginLeft: 2}}>*</Text>

								                  </View>




                                <TouchableOpacity activeOpacity={.5} onPress={this.selectBirthDate} >

								             <View
												 style = {{ marginTop:5, flexDirection:'row',

												    borderRadius:9,
													borderColor: '#d3d3d3',
													borderWidth:1,
													alignItems:'center',
													justifyContent:'center',

													marginTop:5,
												 }}
												 >
											    <TextInput
												  style={styles.inpText2}
												  editable={false}
												  pointerEvents="none"
												  onTouchStart={()=>  this.selectBirthDate}
												  placeholder={this.state.date_of_birth_placeholder}
												  onChangeText={(birthdate) => this.setState({birthdate})}
												   value={this.state.birthdate}
												  />
												  <View
													style = {{flex:2, alignItems:'flex-end', justifyContent:'center', height:40, marginLeft:4,marginRight:10}}
													>

													<Image
														   style= {{height:15, width:15, marginRight:3 }}
														   source={require('../../assets/calendar.png')}
														  />
													</View>

												 </View>
												  </TouchableOpacity>



												   <View
													  style ={{flexDirection:'row', }}
													  >
												  <Text style={{color:'#000', fontSize: 14, height:20, marginLeft:5, marginTop:5,fontFamily:'museo700-regular-webfont'}}>{myConstClass.Anniversary_date}</Text>
												   <Text style={{color:'#ff0000', height:20, marginTop:5, marginLeft: 2}}>*</Text>

								                  </View>



										    <TouchableOpacity activeOpacity={.5} onPress={this.selectAnniversaryDate} >
											   <View
												 style = {{ marginTop:5, flexDirection:'row',

												    borderRadius:7,
													borderColor: '#d3d3d3',
													borderWidth:1,
													alignItems:'center',
													justifyContent:'center',

													marginTop:5,
												 }}
												 >
											    <TextInput
												  style={styles.inpText2}
												  editable={false}
												  pointerEvents="none"
												  onTouchStart={()=>  this.selectAnniversaryDate}
												  placeholder={myConstClass.Anniversary_date_placeholder}
												  onChangeText={(anniversarydate) => this.setState({anniversarydate})}
												   value={this.state.anniversarydate}
												  />
												  <View
													style = {{flex:2, alignItems:'flex-end', justifyContent:'center', height:40, marginLeft:4, marginRight:10}}
													>

													<Image
														   style= {{height:15, width:15, marginRight:3 }}
														   source={require('../../assets/calendar.png')}
														  />
													</View>

												 </View>
												   </TouchableOpacity>


												   <View
													  style ={{flexDirection:'row', }}
													  >
												  <Text style={{color:'#000', fontSize: 14, height:20, marginLeft:5, marginTop:5,fontFamily:'museo700-regular-webfont'}}>{myConstClass.shop_name}</Text>
												   <Text style={{color:'#ff0000', height:20, marginTop:5, marginLeft: 2}}>*</Text>

								                  </View>


											  <TextInput
												  style={styles.inpText}
												  placeholder={myConstClass.shop_name_placeholder}
												  onChangeText={(shopname) => this.setState({shopname})}
												   value={this.state.shopname}
												  />


												   <View
													  style ={{flexDirection:'row', }}
													  >
												  <Text style={{color:'#000', fontSize: 14, height:20, marginLeft:5, marginTop:5,fontFamily:'museo700-regular-webfont'}}>{myConstClass.gst}</Text>
												   <Text style={{color:'#ff0000', height:20, marginTop:5, marginLeft: 2}}>*</Text>

								                  </View>



											  <TextInput
												  style={styles.inpText}
												  placeholder={myConstClass.gst_placeholder}
												  onChangeText={(gstnumber) => this.setState({gstnumber})}
												   value={this.state.gstnumber}
												  />



											 <View
													  style ={{flexDirection:'row', marginTop:5 }}
													  >
												  <Text style={{color:'#000', fontSize: 14, height:20, marginLeft:5, marginTop:5,fontFamily:'museo700-regular-webfont'}}>{myConstClass.address}</Text>
												   <Text style={{color:'#ff0000', height:20, marginTop:5, marginLeft: 2}}>*</Text>
												   <TouchableOpacity activeOpacity={.5} onPress={this.locationcurrent} style={{alignItems:'flex-start',

													  }}>
														<Image
														  style = {{height:15, width:15,marginTop:5,   alignSelf:'center'}}
														 source={require('../../assets/addressone1.png')}
													 />
													</TouchableOpacity>


								                  </View>


                               <View

							   style = {{

								   flex: 0,

								 backgroundColor:'#ffffff',

								 position: 'relative'

							   }}>

								  <GooglePlacesAutocomplete
								   ref={(instance) => { this.locationRef = instance }}
										   placeholder={myConstClass.address_placeholder}

          minLength={1} // minimum length of text to search
          autoFocus={false}
          returnKeyType={'search'}
          listViewDisplayed="false"
          fetchDetails={true}

          onPress={(data, details = null) => {


			 console.log(data.description)

			this.setState({completeaddress: data.description})

			this.setdata(details)
          }}
          getDefaultValue={() => {
            return ''; // text input default value
          }}
          query={{

            key: 'AIzaSyCqj879GqActsVPEczhEKiTSei10bZqxZU',
            language: 'en',
            components:'country:in',
            //strictbounds: true,
          }}
          styles={{
            description: {
              fontWeight: 'bold',
              color: '#fff',
            },
            listView: {
            position: 'relative',
            width: deviceWidth-30,


            backgroundColor: 'grey',
            borderRadius: 5,
            borderWidth: 0,
            borderColor: 'black',
            top: 4,
			zIndex: 50,
            },

			 textInputContainer: {
      backgroundColor: '#ffffff',
       height:50,
	   borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,

    },
    textInput: {
      marginLeft: 0,
      marginRight: 0,
      height: 40,
      color: '#5d5d5d',
      fontSize: 14,
	  padding:0
    },


            predefinedPlacesDescription: {
              color: '#fff',
            },
          }}
          currentLocation={false}
          currentLocationLabel="Current location"
          nearbyPlacesAPI="GoogleReverseGeocoding"
          GoogleReverseGeocodingQuery={{
	    key: 'AIzaSyCqj879GqActsVPEczhEKiTSei10bZqxZU',

          }}
          enablePoweredByContainer={false}
          GooglePlacesSearchQuery={{

            rankby: 'distance',
            types: 'food',
          }}
          filterReverseGeocodingByTypes={[
          ]}
          debounce={200}



        />

</View>


										 <View style = {{ zIndex:99, marginTop: 10}}>

										<View
											  style={{flexDirection:'row', height:50}}
											  >

											  <View
											   style={{flex: 4,flexDirection:'column', height:50}}
											   >

												    <View
													  style ={{flexDirection:'row', }}
													  >
												   <Text style={{ color: '#000000',fontSize: 14, fontFamily:'museo700-regular-webfont', marginLeft:10}}>{myConstClass.state}</Text>
													  <Text style={{ color: '#ff0000', marginLeft:2}}>*</Text>
													 </View>




													<View
													  style={styles.bottle_size}
													  >


														<Picker
																	  selectedValue={this.state.stateitm}
																	  style={{ height: 20,width: '100%' }}


																	  onValueChange={(itemValue, itemIndex) => this.pickerChangeState(itemValue,itemIndex)}

																	  >
																	  {

																		  this.state.StateList.map( (v, i)=>{
																		   return <Picker.Item label={v.name} value={v.id} key={i} />
																		  })

																		 }

																	</Picker>
													 </View>


										  </View>

												   <View
												   style= {{flex:1, height:50}}
												   ></View>


													 <View
															style={{flex: 4,flexDirection:'column', height:50, marginLeft:10}}
													   >

														   <View
													  style ={{flexDirection:'row', }}
													  >
												   <Text style={{ color: '#000000',fontSize: 14, fontFamily:'museo700-regular-webfont', marginLeft:10}}>{myConstClass.district}</Text>
													  <Text style={{ color: '#ff0000',marginLeft:2}}>*</Text>
													 </View>
															  <View
															  style={styles.quantity}
															  >

																	<Picker
																	  selectedValue={this.state.distitm}
																	  style={{ height: 20,width: '100%' }}


																	  onValueChange={(itemValue, itemIndex) => this.pickerChangeDistrict(itemValue,itemIndex)}

																	  >
																	  {

																		  this.state.districtList.map( (v, i)=>{
																		   return <Picker.Item label={v.name} value={v.id} key={i} />
																		  })

																		 }

																	</Picker>
															</View>
													 </View>

											 </View>



											 <View
											  style={{flexDirection:'row', height:50, marginTop: 20}}
											  >

											  <View
											   style={{flex: 1,flexDirection:'column', height:50}}
											   >

												    <View
													  style ={{flexDirection:'row', }}
													  >
												   <Text style={{ color: '#000000',fontSize: 14, fontFamily:'museo700-regular-webfont', marginLeft:10}}>{myConstClass.city}</Text>
													  <Text style={{ color: '#ff0000', marginLeft:2}}>*</Text>
													 </View>
													  <View
													  style={styles.bottle_size}
													  >


															 <Picker
																	  selectedValue={this.state.cityitm}
																	  style={{ height: 20,width: '100%' }}


																	  onValueChange={(itemValue, itemIndex) => this.pickerChangeCity(itemValue,itemIndex)}

																	  >
																	  {

																		  this.state.CityList.map( (v, i)=>{
																		   return <Picker.Item label={v.name} value={v.id} key={i} />
																		  })

																		 }

																	</Picker>
													 </View>

										  </View>





											 </View>




											  <View
													  style ={{flexDirection:'row',  marginTop:15}}
													  >
												  <Text style={{color:'#000', fontSize: 14, height:20, marginLeft:5, marginTop:5,fontFamily:'museo700-regular-webfont'}}>{myConstClass.pincode}</Text>
												    <Text style={{color:'#ff0000', height:20, marginTop:5, marginLeft: 2}}>*</Text>

								                  </View>

								     <KeyboardAvoidingView behavior="padding" enabled>

											  <TextInput
												  style={styles.inpText}
												  placeholder='Your Pincode'
												  onChangeText={(pincodename) => this.setState({pincodename})}
												  value={this.state.pincodename}
												  />

											<TouchableHighlight
											 disabled={this.state.loginenable}
											  style={styles.submit}
											  onPress={this.sendformData}
											  underlayColor='#ba2123'>
												<Text style={styles.submitText}>{myConstClass.btn_update_profile}</Text>
										   </TouchableHighlight>
										 </KeyboardAvoidingView>




								  </View>


								  </View>

                         </KeyboardAwareScrollView>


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
     paddingVertical: 20,
	 paddingLeft:10,
	 paddingRight:10,
  },

  textInputContainer: {

	  flexDirection:'column',
    paddingVertical: 20,
	 paddingLeft:10,
	 paddingRight:10,
	 width:'100%',

	 backgroundColor:'#fff',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#d3d3d3',
	shadowColor: '#e3e3e3',
									shadowOffset: { height: 4, width: 4 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 10,
	paddingTop:15,
	paddingBottom:15,
	marginTop:10


  },

  inpText:{
			marginTop:3,
			height:40,
			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,

			width : '100%',
			paddingLeft:7,
			fontFamily:'museo300-regular-webfont'
		},

		inpTextContact:{
			marginTop:3,
			height:40,
			backgroundColor:'#C8C8C8',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,

			width : '100%',
			paddingLeft:7,
			fontFamily:'museo300-regular-webfont'
		},


		 inpText2:{


			backgroundColor:'#ffffff',

			paddingLeft:10,
			width : '100%',
			flex:8,
			fontFamily:'museo300-regular-webfont'

		},


		inpText1:{

			height:40,
			marginTop:4,
			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,
			paddingLeft:10,
			width : '100%',
			fontFamily:'museo300-regular-webfont'
		},

  bottle_size:{
			marginTop:5,
			height:40,
			width:200,
			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,
			padding:5,
			width : '100%',


		},

		quantity:{
			marginTop:5,
			height:40,
			width:200,
			marginLeft: 15,
			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,

			padding:5,
			width : '100%',
			alignSelf:'flex-end'

		},




  submit:{
	 height:45,
	 width:150,
    marginRight:10,
    marginLeft:10,
    marginTop:30,
    paddingTop:10,
    paddingBottom:10,
    backgroundColor:'#ba2123',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#ba2123',
	alignSelf:'center',
	shadowColor: '#e3e3e3',
	shadowOffset: { height: 3, width: 3 },
	shadowOpacity: 0.75,
	shadowRadius: 1,
	elevation: 3,

  },
  submitText:{
      color:'#fff',
      textAlign:'center',
	  fontFamily:'museo700-regular-webfont',
	  fontSize:16,
  }
	});
