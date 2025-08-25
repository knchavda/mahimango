	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView , BackHandler, AsyncStorage, ToastAndroid, Picker } from 'react-native';
     import Loader from '../loader';
	import * as myConstClass from '../EnConstant';
	import * as myAppConst from '../AppConstants';
	import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
	import * as Location from 'expo-location';
	import * as Permissions from 'expo-permissions';
import Constants from 'expo-constants';
	import {  Notifications } from 'expo';
	export default class AddCustomer extends React.Component {
		
		static navigationOptions = {
		title: '',
		comments:'',
		 header: null,
	  };
	  
	  
	   constructor(props) {
		    super(props);
		    this.state= { 
			 userId:'',
			fullname:'',
			contactnumber:'',
			customerunder:'',
			 isLoading: false,
			 isWebServiceCall: false,
			      distList:[],   
            distcurrentLabel :'',
            latitude: '',
			longitude: '',	
            locationaddress:'',
            comingfromdata: ''			
			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.callAddCustomer = this.callAddCustomer.bind(this);
			this.getDistributor = this.getDistributor.bind(this);
			this.getcurrentLocation = this.getcurrentLocation.bind(this);
			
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
							  
						  }else{
							 this.props.navigation.navigate("DispatchHistory", {
						name: "HomeScreen",
						
						
					  }); 
						  }
						  //this.props.navigation.navigate('OrderDetails')
						  
					  }
					   else if(notification.data.code == 4){
						  
						  this.props.navigation.navigate('Notification')
					  
					  }
					   else if(notification.data.code == 8){
						  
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
						  var comingfrom = this.props.navigation.state.params.coming_from;
						  console.log('comingfrom', comingfrom)
						  this.setState({comingfromdata: comingfrom+""})
					  }catch(error){
						  console.log('error', error)
						  
					  }
			
			
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {
						
						
						  
						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                             console.log("userId=="+value,this.state.userId+"")
							  // this.getcurrentLocation();
							     this.getDistributor();
                            }.bind(this));
		
						
					  }).done(); 
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}
		
		
		handleBackButtonClick() {
        try{
				if(this.state.comingfromdata == 'retailerlist'){
				
				this.props.navigation.state.params.onSelect('dummy');
				this.props.navigation.goBack(null);
			}else{
				 this.props.navigation.goBack(null);
			}
			}catch(error){
				this.props.navigation.goBack(null);
			}
    return true;
}


      



  callAddCustomer(){
	  
	  if(this.state.fullname== ''){
		  
		  alert('Please enter valid fullname')
		  return;
	  }
	  
	  if(this.state.contactnumber== ''){
		  
		   alert('Please enter valid contact number')
		  return;
	  }
	  
	  if(this.state.customerunder== '' || this.state.customerunder == '-6'){
		  
		  alert('Please enter valid customer under which distributor')
		  return;
	  }
	  
	  
	  console.log(this.state.customerunder);
	   
	 this.setState({isLoading:true})
	   this.setState({isWebServiceCall:true})
	   let formData = new FormData();
	 
	 
	
	        formData.append('full_name',  this.state.fullname);
	  
		 
		  formData.append('contact_number', this.state.contactnumber+"");
		   formData.append('distributor', this.state.customerunder);
		    formData.append('refference_id', this.state.userId);
		   formData.append('lat', 0.00);
		    formData.append('long', 0.00);
			
			formData.append('location',  '');
			
  console.log(formData);
  

  return fetch('https://mypledgeapp.com/createretailers',{
  method: 'POST',
  headers : {
'Accept': 'application/json',

 'Content-Type': 'multipart/form-data',
},
  body: formData,
  }).then((response) => response.json())
    .then((responseJson) => {
	  this.setState({isLoading:false})
	  this.setState({isWebServiceCall:false})
	  console.log("response image", responseJson)
	  
	    this.setState ({isWebServiceCall: false}, function(){
			                  //alert(this.state.full_code+"");
                            
							
                            }.bind(this));
    if(responseJson.status == true){
			//alert(responseJson.message) 
			 ToastAndroid.showWithGravity(
										  responseJson.data,
										  ToastAndroid.SHORT,
										  ToastAndroid.CENTER,
										);
			   if(this.state.comingfromdata == 'retailerlist'){
				  this.handleBackButtonClick()
			  }else{
				  this.props.navigation.navigate("RetailerListSales", {
					name: "RetailerListSales",
					
					coming_from: 'retailerlistsales',
					
					onSelect1: this.onSelect1,
					coming_from: 'addcustomer',
				  });
			  }
		}else{
			
			
				responseJson.message.contact_number.map( (v,i)=>{

			                           
			                      alert(v);
			
						  
						 })
			
			
			
			
			
			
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

  onSelect1 = data => {
	   
    this.handleBackButtonClick()
   };
  
  getDistributor = async () => {
	this.setState({isLoading:true})
	 let urllocal = 'https://mypledgeapp.com/alldistribuotrs/'+this.state.userId;
		 
		 console.log('url local', urllocal)
		 
		 
		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		
		
		if(responseJson.status == true){
			
			console.log('distri data', responseJson.data)
			var arr= [];
			
			 var obj  = {'id': -6, 'full_name':'--Select Distributor--'};
								   
								   arr.push(obj);
			
			
			responseJson.data.map( (v,i)=>{

			
			                       var objnew  = {'id': v.id, 'full_name':v.full_name};
								   
								  arr.push(objnew);
			
						  
						 })
						 
						  console.log('new array:', arr)
								 this.setState({distList: arr}, function(){
						console.log('distri inner', this.state.distList)
						}.bind(this));
				
					
			
			
			
			//this.onPhoneComplete()
		}else{
			console.log('distri data', responseJson.data)
			var arr= [];
			
			 var obj  = {'id': -6, 'full_name':'--Select Distributor--'};
								   
								   arr.push(obj);
			this.setState({distList: arr}, function(){
						console.log('distri inner', this.state.distList)
						}.bind(this));
			//alert('User is not Authorised')
		}
      console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });
	
	
};
  
  
  
  pickerChangeState(value,index){
	
	  
	  
	  this.state.distList.map( (v,i)=>{

  if( index == i ){
	      
		   this.setState({distcurrentLabel: v.full_name}, function(){
			  
			}.bind(this));
			
			this.setState({customerunder: v.id}, function(){
				
				
			}.bind(this));
		   
    
  }

 })
 

	 
 }
  
  
  async getcurrentLocation(){
	  let { status } = await Permissions.askAsync(Permissions.LOCATION);
	 
	 if( status === 'granted'){
		 
		
		
		this.setState({isLoading: true})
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

			fetch('https://maps.googleapis.com/maps/api/geocode/json?address=' + this.state.latitude + ',' + this.state.longitude + '&key=' + 'AIzaSyCeDmSnXbnJFnRU1dXys-yuOInebRr4bvc')
        .then((response) => response.json())
        .then((responseJson) => {
            console.log('ADDRESS GEOCODE is BACK!! => ' + responseJson.results[0].formatted_address);
			this.setState({locationaddress: responseJson.results[0].formatted_address})
          })
	  
	  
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
  
		
	  render() {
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
						  
						  
						  <View style={{ flex:8, flexDirection:'row', marginTop:15,
						  
						 
						  }}>
								  <TouchableOpacity activeOpacity={.5} onPress={this.handleBackButtonClick} style={{flex:1,alignItems:'flex-start',

								  }}>
									<Image
									  style = {{height:25, width:25, marginLeft: 5, marginTop: 5, alignSelf:'center'}}
									 source={require('../../assets/back.png')}
								 />
								</TouchableOpacity>	
								
								

								<Text style={{flex:9, textAlign:'center', color:'#000000', fontSize: 18,  fontFamily:'museo900-regular-webfont',
								 marginRight:10,
								paddingTop:5,
								}}>{myConstClass.add_customer_title}</Text>
						</View>
						
				</View>
				
				
				<KeyboardAwareScrollView ref='scroll' extraHeight={0} enableOnAndroid={true} keyboardShouldPersistTaps="handled" 
      contentContainerStyle={styles.contentContainer}>
				 
				             
							 
							  <View
								  style = {styles.textInputContainer}
								  
								  >
							 
							 
							   <View
								  style ={{flexDirection:'row',  marginTop:5,}}
								  >
							            <Text style={{color:'#000', fontSize: 14, height:20, marginLeft:5,fontFamily:'museo700-regular-webfont'}}>{myConstClass.add_customer_name}</Text>
										 <Text style={{color:'#ff0000', height:20,  marginLeft: 2}}>*</Text>
									  
								  </View>
								  
											  <TextInput
												  style={styles.inpText}
												   returnKeyType = { "next" }
												  placeholderTextColor = '#a4a4a4'
												  placeholder={myConstClass.add_customer_name_placeholder}
												  onChangeText={(fullname) => this.setState({fullname})}
												  />
												  
												  <View
								  style ={{flexDirection:'row', marginTop:15,}}
								  >
												   <Text style={{color:'#000', fontSize: 14, height:20, marginLeft:5, fontFamily:'museo700-regular-webfont'}}>{myConstClass.add_customer_contact_number}</Text>
												    <Text style={{color:'#ff0000', height:20,  marginLeft: 2}}>*</Text>
									  
								  </View>
								  
											  <TextInput
												  style={styles.inpText}
												   returnKeyType = { "next" }
												    maxLength={10}
												   keyboardType={'numeric'}
												  placeholderTextColor = '#a4a4a4'
												  placeholder={myConstClass.add_customer_contact_number_placeholder}
												  onChangeText={(contactnumber) => this.setState({contactnumber})}
												  />
												  
												    <View
								  style ={{flexDirection:'row',marginTop:15,}}
								  >
												   <Text style={{color:'#000', fontSize: 14, height:20, marginLeft:5, fontFamily:'museo700-regular-webfont'}}>{myConstClass.add_customer_under}</Text>
								  
											  <Text style={{color:'#ff0000', height:20, marginLeft: 2}}>*</Text>
									  
								  </View>
								  



                                                       <View
													  style={styles.bottle_size}
													  >
									 
												 
														<Picker
																	  selectedValue={this.state.customerunder}
																	  style={{ height: 20,width: '100%' }}
																	   
																	   
																	  onValueChange={(itemValue, itemIndex) => this.pickerChangeState(itemValue,itemIndex)}
																	   
																	  >
																	  
																	  
																	  
																	  {

																		  this.state.distList.map( (v, i)=>{
																			  
																			  
																		   return <Picker.Item label={v.full_name} value={v.id} key={i} />
																		  })

																		 }
																	 
																	</Picker>
													 </View>


											
												  
												  
							 
                             
							 <TouchableHighlight
							  style={styles.submit}
							  disabled={this.state.isWebServiceCall}
							  onPress={this.callAddCustomer}
							  underlayColor='#ff0000'>
								<Text style={styles.submitText}>{myConstClass.add_customer_btn}</Text>
				           </TouchableHighlight>
				 
				 
				 </View >
							 
				 
				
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
	paddingLeft:15,
	paddingRight:15,
  },
  
  
  submit:{
	 height:45,
	 width:150,
   
   
    marginTop:20,
    paddingTop:10,
    paddingBottom:10,
    backgroundColor:'#ba2123',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#ba2123',
	
	shadowColor: '#e3e3e3',
									shadowOffset: { height: 3, width: 3 },
									shadowOpacity: 0.5,
									shadowRadius: 1,
									elevation: 3,
	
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
  
  submitText:{
      color:'#fff',
      textAlign:'center',
	  fontSize:16,
	  fontFamily:'museo700-regular-webfont'
  },
  
  inpText:{
			marginTop:3,
			height:50,
			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,
			
			width : '100%',
			paddingLeft:7,
			fontFamily:'museo300-regular-webfont'
		},
		
		
		
		textInputContainer: {
	 
	  flexDirection:'column',
     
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
	paddingTop:25,
	paddingBottom:60,
	marginTop:10
	
	 
  },
		
	});
