	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView , BackHandler, AsyncStorage, Alert} from 'react-native';
import * as myAppConst from '../AppConstants';
	import * as myConstClass from '../EnConstant';
	import Loader from '../loader';
	import {  Notifications } from 'expo';
	import Icon from 'react-native-vector-icons/FontAwesome';
	import { StackActions, NavigationActions } from 'react-navigation';
	export default class ProfileRetailer extends React.Component {

		static navigationOptions = {
		title: '',
		 header: null,
	  };


	   constructor(props) {
		    super(props);
		    this.state= {
				    imageurl:'https://mypledgeapp.com/upload_image/1547219807-retailer.png',
                    fullname:'',
					phone:'',
					paytmnumber:'',
					emailid:'',
					anniversarydate:'',
					birthdate:'',
					shopname:'',
					gstnumber:'',
					completeaddress:'',
					assigned_salesman: '',
					pincode:'',
					userId:'',
					profileData:'',
					 isLoading: false,
					 user_role:'',
					 comingfromdata:'',
					 redirectValue: '',sales_no:''

			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.navigatetoeditProfile = this.navigatetoeditProfile.bind(this);
			this.onSelect = this.onSelect.bind(this);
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

		componentWillMount() {

			const { navigation } = this.props;


     this.focusListener = navigation.addListener("didFocus", () => {
       this._notificationSubscription = Notifications.addListener(this._handleNotification);
    });
			try{
				var comngfrm = this.props.navigation.state.params.coming_from;
				console.log('comingfrom',comngfrm)
				this.setState({comingfromdata:comngfrm})

			}catch(error){

			}
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);





	 AsyncStorage.getItem(myAppConst.USER_ROLE).then((value) => {



						  this.setState({user_role: value})

						  //alert(this.state.user_role);


					  }).done();


	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                             console.log("userId=="+value,this.state.userId+"")
							 this.fetchApiData();
                            }.bind(this));



					  }).done();
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}

		handleBackButtonClick() {


			AsyncStorage.getItem(myAppConst.REDIRECT).then((value) => {




						    this.setState({comingfromdata: value})



							  if(this.state.comingfromdata == '0'){

									 Alert.alert(
					  'Prompt',
					  myConstClass.profile_popup,
					  [



						{text: 'Ok', onPress: () =>this.navigatetoeditProfile()},
					  ],
					  { cancelable: false }
					  )

									// BackHandler.exitApp();
							}else{
								 //this.props.navigation.goBack(null);

								 const resetAction = StackActions.reset({
													  index: 0,
													  actions: [NavigationActions.navigate({ routeName: 'Drawer1' })],
													});
													this.props.navigation.dispatch(resetAction);


								return true;
							}




					  }).done();






		}

navigatetoeditProfile(){

	this.props.navigation.navigate("EditProfile", {
    name: "ProfileScreen",
    onSelect: this.onSelect,
	profileobject:this.state.profileData
  });

	// this.props.navigation.navigate('EditProfile', {profileobject:this.state.profileData})
}


 onSelect = data => {
     AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                             console.log("userId=="+value,this.state.userId+"")
							 this.fetchApiData();
                            }.bind(this));


					  }).done();
  };


 componentDidMount(){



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





		 console.log('url local2', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		 this.setState({isLoading:false})
		if(responseJson.status == true){



			 let data = responseJson.data;

			 this.setState ({profileData: responseJson.data}, function(){
			                  //alert(this.state.full_code+"");


                            }.bind(this));
			 console.log('data is', data);
			 console.log('full_name', data.fullname);

			  this.setState({imageurl: data.image}, function(){
				   AsyncStorage.setItem(myAppConst.USER_IMAGE, data.image);
			}.bind(this));

			this.setState({full_name:  data.full_name.charAt(0).toUpperCase() + data.full_name.slice(1)}, function(){
			}.bind(this));




			this.setState({phone: data.contact_number}, function(){
			}.bind(this));

			 if(data.paytm_number != null  && data.paytm_number.length> 0  ){

			 this.setState({paytmnumber: data.paytm_number}, function(){
			}.bind(this));
			 }else{
				  this.setState({paytmnumber: 'N/A'})
			 }


			this.setState({emailid: data.email}, function(){
			}.bind(this));

			if(data.anniversary_date == '' || data.anniversary_date == null || data.anniversary_date == '01-january-1970'){
				data.anniversary_date = 'N/A'
			}

			this.setState({anniversarydate: data.anniversary_date}, function(){
			}.bind(this));

			if(data.dob == '' || data.dob == null || data.dob == '01-january-1970'){
				data.dob = 'N/A'
			}

			this.setState({birthdate: data.dob}, function(){
			}.bind(this));


			if(data.shop_name != null  && data.shop_name.length> 0  ){
				this.setState({shopname: data.shop_name.charAt(0).toUpperCase() + data.shop_name.slice(1) }, function(){
			}.bind(this));
			}else{
				this.setState({shopname: 'N/A' }, function(){
			}.bind(this));
			}



			if(data.gst_number != null  && data.gst_number.length> 0  ){
			this.setState({gstnumber: data.gst_number}, function(){
			}.bind(this));
			}else{
				this.setState({gstnumber: 'N/A'}, function(){
			}.bind(this));
			}


			var addressl = data.address == null? 'N/A': data.address
			var citl =data.city == null? 'N/A': data.city;
			var statel=data.state == null? 'N/A': data.state
			var districtl= data.district== null? 'N/A': data.district


			this.setState({completeaddress: addressl+", "+citl+", "+districtl+" "+statel}, function(){
			}.bind(this));


			this.setState({pincode: data.pin_code== null? 'N/A': data.pin_code}, function(){
			}.bind(this));

			this.setState({assigned_salesman: data.salesman== null? 'N/A': data.salesman}, function(){
			}.bind(this));
			this.setState({sales_no: data.salesman_number== null? 'N/A': data.salesman_number}, function(){
			}.bind(this));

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


	  render() {


		return (
		  <View style={styles.container}>

		   <Loader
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
								}}>{myConstClass.my_profile_title}</Text>
						</View>

				</View>


				 <ScrollView contentContainerStyle={styles.contentContainer}>




							 <View
							  style = {{height:120, width:120, alignSelf:'center',borderRadius: 60, overflow: 'hidden',borderColor:'#d3d3d3', borderWidth:0.5}}
							 >

							  <Image
									  style = {{height:120, width:120, alignSelf:'center'}}
									 source={{uri:this.state.imageurl}}
								 />

							 </View>


							   <View

							  style= {{height: 30, flex:1, flexDirection:'row', marginTop: 10,

							  alignItems:'center',
							  justifyContent:'center',
							  paddingLeft:20,
							  }}
							  >

						  	<Text style={{alignSelf:'center',textAlign:'center' ,color:'#000000', fontSize: 17, fontFamily:'museo700-regular-webfont',



							height:'100%',
							justifyContent:'center',
							textAlign:'center',
							paddingTop:5,

							}}>{this.state.full_name}</Text>

							  </View>







                               <View
								  style = {{flexDirection: 'row',  paddingLeft:20, paddingRight:5, marginTop:15 }}
								  >

								   <View
								  style = {{alignItems:'center'}}>
								  <Image
										  style = {{height:24, width:17, marginLeft:3}}
										 source={require('../../assets/phone.png')}
									 />
									 </View>

								  <Text style={{ marginLeft: 15, color:'#000', fontSize: 15,  height:25, fontFamily:'museo300-regular-webfont', height:'100%', textAlign:'center', paddingTop:3,}}>{this.state.phone}</Text>

								  </View>


                                 <View
								  style = {{flexDirection: 'row',  paddingLeft:20, paddingRight:5, marginTop:15 }}
								  >


								   <View
								  style = {{alignItems:'center'}}>
								  <Image
										  style = {{height:24, width:24}}
										 source={require('../../assets/paytm.png')}
									 />
									 </View>
								  <Text style={{ marginLeft: 10, color:'#000', fontSize: 15,  height:25,fontFamily:'museo300-regular-webfont', height:'100%', textAlign:'center', paddingTop:3, }}>{this.state.paytmnumber}</Text>

								  </View>





								   <View
								  style = {{flexDirection: 'row',  paddingLeft:20, paddingRight:5, marginTop:15, }}
								  >

								   <View
								  style = {{alignItems:'center'}}>
								  <Image
										  style = {{height:24, width:24}}
										 source={require('../../assets/birthday.png')}
									 />
									 </View>
								  <Text style={{ marginLeft: 10, color:'#000', fontSize: 15,  height:25,fontFamily:'museo300-regular-webfont', height:'100%', textAlign:'center', paddingTop:3, }}>{this.state.birthdate}</Text>

								  </View>

								   <View
								  style = {{flexDirection: 'row',  paddingLeft:20, paddingRight:5, marginTop:15 }}
								  >

								  <View
								  style = {{alignItems:'center'}}>
								  <Image
										  style = {{height:24, width:24}}
										 source={require('../../assets/anniversary.png')}
									 />
									 </View>
								  <Text style={{ marginLeft: 10, color:'#000', fontSize: 15,  height:25,fontFamily:'museo300-regular-webfont', height:'100%', textAlign:'center', paddingTop:3,}}>{this.state.anniversarydate}</Text>

								  </View>

								   <View
								  style = {{flexDirection: 'row',  paddingLeft:20, paddingRight:5, marginTop:15 }}
								  >

								  <View
								  style = {{alignItems:'center'}}>
								  <Image
										  style = {{height:24, width:24}}
										 source={require('../../assets/shop.png')}
									 />
									 </View>
								  <Text style={{ marginLeft: 10, color:'#000', fontSize: 15,  height:25,fontFamily:'museo300-regular-webfont', height:'100%',  paddingTop:3, paddingRight:5}}>{this.state.shopname}</Text>

								  </View>

								   <View
								  style = {{flexDirection: 'row',  paddingLeft:20, paddingRight:5, marginTop:15 }}
								  >

								  <View
								  style = {{alignItems:'center'}}>
								  <Image
										  style = {{height:24, width:24}}
										 source={require('../../assets/gst.png')}
									 />
									 </View>
								  <Text style={{ marginLeft: 10, color:'#000', fontSize: 15,  height:25, fontFamily:'museo300-regular-webfont', height:'100%', textAlign:'center', paddingTop:3,}}>{this.state.gstnumber}</Text>

								  </View>

								   <View
								  style = {{flexDirection: 'row',  paddingLeft:20, paddingRight:5, marginTop:15 }}
								  >

								 <View
								  style = {{alignItems:'center'}}>
								  <Image
										  style = {{height:24, width:24}}

										 source={require('../../assets/address.png')}
									 />
									 </View>
								  <Text style={{ marginLeft: 10, color:'#000', fontSize: 15,  height:25,fontFamily:'museo300-regular-webfont', height:'100%',  paddingTop:3,  paddingRight:5}}>{this.state.completeaddress}</Text>

								  </View>

									<View
								 style = {{flexDirection: 'row',  paddingLeft:20, paddingRight:5, marginTop:15 }}
								 >

								<View
								 style = {{alignItems:'center'}}>
								 <Image
										 style= {{height:24, width:24}}

										source={require('../../assets/sales_grp.png')}
									/>
									</View>
								 <Text style={{ marginLeft: 10, color:'#000', fontSize: 15,  height:25,fontFamily:'museo300-regular-webfont', height:'100%',  paddingRight:5, paddingTop:3,}}>{this.state.assigned_salesman}</Text>

								 </View>

								 <View
								style = {{flexDirection: 'row',  paddingLeft:20, paddingRight:5, marginTop:15 }}
								>

								<View
								style = {{alignItems:'center',paddingLeft:10}}>
								 <Icon name="mobile-phone" color="#fab003" size={27}/>
								 </View>
								<Text style={{ marginLeft: 12, color:'#000', fontSize: 15,  height:25,fontFamily:'museo300-regular-webfont', height:'100%',  paddingRight:5, marginTop:5,}}>{this.state.sales_no}</Text>

								</View>


								  <TouchableHighlight
					  style={styles.submit}
					  onPress={this.navigatetoeditProfile}
					  underlayColor='#ba2123'>
						<Text style={styles.submitText}>{myConstClass.btn_edit_profile}</Text>
				   </TouchableHighlight>





                         </ScrollView>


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
    paddingVertical: 20
  },


  submit:{
	 height:45,
	 width:150,
    marginRight:10,
    marginLeft:10,
    marginTop:20,
    paddingTop:10,
    paddingBottom:10,
    backgroundColor:'#ba2123',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#ba2123',
	alignSelf:'center',
	shadowColor: '#e3e3e3',
									shadowOffset: { height: 3, width: 3 },
									shadowOpacity: 0.5,
									shadowRadius: 1,
									elevation: 3,

  },
  submitText:{
      color:'#fff',
      textAlign:'center',
	  fontSize:16,
	  fontFamily:'museo700-regular-webfont'
  }
	});
