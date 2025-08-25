import React from 'react';
import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight, AsyncStorage,Button,ActivityIndicator,Platform,TouchableOpacity  } from 'react-native';
import * as Font from 'expo-font';
import NetInfo from '@react-native-community/netinfo';

import firebase from 'firebase/app'
import 'firebase/auth'
import * as myConstClass from '../EnConstant';
import * as myAppConst from '../AppConstants';
import Loader from '../loader';
import OfflineNotice from '../OfflineNotice';
import { StackActions, NavigationActions } from 'react-navigation';
import { Notifications } from 'expo';
import * as Permissions from 'expo-permissions';
import Constants from 'expo-constants';
export default class Splash extends React.Component {
static navigationOptions = {
		 title: '',
		 header: null,
};
constructor(props) {
		    super(props);
			this._notificationSubscription = null;
		    this.state= { 
			user: undefined,
            phone: '',
			phoneneximo: '',
            confirmationResult: undefined,
			userverified:false,
            code: '',
			 isLoading: false,
			 REQUESTID:undefined,
			 loginenable: false,
			 user_role:'',
			 redirectdata:'',
			  receivedNotification: null,
    lastNotificationId: null,
	navigatecode:'',
	notification: {},
	 token:'',
			}
			firebase.auth().onAuthStateChanged(user => {
            this.setState({user})
			//console.log(user);
			
        })
		
	   }
static navigationOptions = ({ navigation, screenProps }) => ({
                  drawerLockMode: 'locked-closed'
}); 

_handleNotification = (notification) => {
    
	    
	try{
		
		
		
		if(notification.origin == 'selected' ){
			this.setState({notification: notification});
			//alert(notification.data.data.name);
			this.setState({navigatecode: notification.data.data.name+""})
			//console.log('navigatecode',this.state.navigatecode);
			
		}
		
			
			
		
	}catch(error){
		//alert('error');
	}
	
  };

 componentWillMount() {
 //AsyncStorage.setItem(myAppConst.REDIRECT, 1+"");
 
 
  this.registerForPushNotificationsAsync();
  this._notificationSubscription = Notifications.addListener(this._handleNotification);
    
   this.userscreensnavigations();

  }
  
  
componentWillUnmount() {
	
	//Notifications.removeListners(this._notificationSubscription);
	
}
  
  
  
  userscreensnavigations(){
	  
	  
 
 AsyncStorage.getItem(myAppConst.USER_VERIFIED).then((value) => {
	 if(value == null){
							  return;
						  }
						
						 if(value != '' && value.length> 0){
						      this.setState({userverified: true});
						 }
         
 
 });
 
 
 
 
 
 AsyncStorage.getItem(myAppConst.REDIRECT).then((value) => {
	 if(value == null){
							  return;
						  }
						
						 if(value != '' && value.length> 0){
							 
							 //console.log('riderctvalue', value)
						      this.setState({redirectdata: value});
						 }
         
 
 });
 
 
 AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {
						
						
						//console.log('user verified',this.state.userverified )
						  if(value == null){
							  return;
						  }
						  
						  if(this.state.userverified == true ){
						
						 if(value != '' && value.length> 0){
							 
							 AsyncStorage.getItem(myAppConst.USER_ROLE).then((value) => {
						

								 if(value != '' && value.length> 0){
									 
									  if(value == 6 || value == 5 || value == 4){
					          
						// this.props.navigation.navigate('HomeScreenNew');
						
						         if(this.state.redirectdata == 1){
						
						                          
						                          
													   const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'Drawer1' })],
								});
								this.props.navigation.dispatch(resetAction);
												   
						
														
										  }else{
											  
											  
											  
											  this.props.navigation.navigate('EditProfile',{
															name: "Login",
														   
															coming_from:'login'
														  });
										  }
						
						  }
						  else if(value == 7){
							  
							  //this.props.navigation.navigate('HomeScreen');
							  
							  	if(this.state.redirectdata == 1){
						
														const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'Drawer2' })],
								});
								this.props.navigation.dispatch(resetAction);
										  }else{
											  this.props.navigation.navigate('EditProfileDistributor',{
															name: "Login",
														   
															coming_from:'login'
														  });
										  }
							  
						  }else if(value == 8){
							  
							  //this.props.navigation.navigate('HomeScreenSales');
							  
							  	if(this.state.redirectdata == 1){
						
														const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'Drawer3' })],
								});
								this.props.navigation.dispatch(resetAction);
										  }else{
											  this.props.navigation.navigate('EditProfileSales',{
															name: "Login",
														   
															coming_from:'login'
														  });
										  }
							  
						  }
									 
									 
								 }
								
								
							  }).done(); 
							 
							 
						 }
						 }
						
						
					  }).done(); 
	  
	  
  }
  
  registerForPushNotificationsAsync = async () => {
	  
    const { status: existingStatus } = await Permissions.getAsync(
    Permissions.NOTIFICATIONS
  );
  let finalStatus = existingStatus;

  // only ask if permissions have not already been determined, because
  // iOS won't necessarily prompt the user a second time.
  if (existingStatus !== 'granted') {
    // Android remote notification permissions are granted during the app
    // install, so this will only ask on iOS
    const { status } = await Permissions.askAsync(Permissions.NOTIFICATIONS);
    finalStatus = status;
  }

  // Stop here if the user did not grant permissions
  if (finalStatus !== 'granted') {
    return;
  }

  // Get the token that uniquely identifies this device
  let token = await Notifications.getExpoPushTokenAsync();
  console.log('token',token)
  
  this.setState({token:token});
  
  
  var push ={ "notification": {
        "body": "Cool offers. Get them before expiring!",
        "title": "Flat 80% discount",
        "icon": "appicon"
    },
    "data" : {
     "name" : "LG LED TV S15",
     "product_id" : "123",
     "final_price" : "2500"
   }
  }
  
  //this.sendPushNotification(token, 'Success Mahimango', push)
  //alert(token)
  
  //console.log(token)
  
    // POST the token to our backend so we can use it to send pushes from there
    /* return fetch(PUSH_ENDPOINT, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        token: {
          value: token,
        },
      }),
    }); */
  };
  
  
  onPhoneChange = (phone) => {
        this.setState({phone})
    }
	
	
	
	 
	
	sendPushNotification(token = this.state.token, title = this.state.title, body = this.state.body) {
  return fetch('https://exp.host/--/api/v2/push/send', {
    body: JSON.stringify({
      to: token,
      title: title,
      body: body,
      data: { message: `${title} - ${body}` },
    }),
    headers: {
      'Content-Type': 'application/json',
    },
    method: 'POST',
  });
}
	
	
	
	
	
callWebLogin = async () =>	{
		
		
		
		
		
		 if(this.state.phone == ''){
			 alert('Please enter registered phone number')
			 return;
		 }
		 
		 this.setState({loginenable:true})
		 this.setState({isLoading:true})
		 
		
		 let mobile = this.state.phone;
		 
		 
	  this.setState({phoneneximo:'+91'+mobile}, function(){
			//alert(this.state.full_code+"");
			
        }.bind(this)); 
		 
		 
		
		 let urllocal = myAppConst.BASE_URL+'checkuser/'+mobile+"?push_token="+ this.state.token;
		 
		 //console.log('url local', urllocal)
		 
		 
		 NetInfo.fetch().then(state => {
           if(state.isConnected)
           {
     return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		if(responseJson.status == 1){
			//console.log('response value role'+ responseJson.Role)
			
			this.setState({user_role: responseJson.Role+""})
			this.setState({redirectdata: responseJson.redirect+""})
			
			
			AsyncStorage.setItem(myAppConst.USER_ROLE, responseJson.Role+"");
			AsyncStorage.setItem(myAppConst.LOGINMOBILENUMBER, this.state.phone);
			
			AsyncStorage.setItem(myAppConst.USER_IMAGE, responseJson.image);
			
			 AsyncStorage.setItem(myAppConst.USER_ID, responseJson.uid+"")
			 AsyncStorage.setItem(myAppConst.REDIRECT, responseJson.redirect+"")
			 
			 
			 
			   AsyncStorage.setItem(myAppConst.USER_VERIFIED, true+"")
						 .then( ()=>{
						// console.log('It was saved successfully')
						 //this.onNeximoMsgCall();
						
						 } )
			 
			 
						 .then( ()=>{
						// console.log('It was saved successfully')
						 
						     if(responseJson.Role == 6 || responseJson.Role == 5 || responseJson.Role == 4){
					// this.reset();
						// this.props.navigation.navigate('HomeScreenNew');
						
						                  if(this.state.redirectdata == 1){
						
														const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'Drawer1' })],
								});
								this.props.navigation.dispatch(resetAction);
										  }else{
											  this.props.navigation.navigate('EditProfile',{
															name: "Login",
														   
															coming_from:'login'
														  });
										  }
						
						  }
						  else if(responseJson.Role == 7){
							 // this.reset();
							  //this.props.navigation.navigate('HomeScreen');
							  
							  
							  if(this.state.redirectdata == 1){
						const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'Drawer2' })],
								});
								this.props.navigation.dispatch(resetAction);
										  }else{
											    this.props.navigation.navigate('EditProfileDistributor',{
															name: "Login",
														   
															coming_from:'login'
														  });
										  }
							  
							  	
							  
						  }else if(responseJson.Role == 8){
							 // this.reset();
							  //this.props.navigation.navigate('HomeScreenSales');
							  
							  if(this.state.redirectdata == 1){
						const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'Drawer3' })],
								});
								this.props.navigation.dispatch(resetAction);
										  }else{
											   this.props.navigation.navigate('EditProfileSales',{
															name: "Login",
														   
															coming_from:'login'
														  });
										  }
							  
							  
							  	
							  
						  }
						 
						 
						 
						 
						 //this.onNeximoMsgCall();
						
						 } )
						 .catch( ()=>{
							 this.setState({loginenable:false})
						 //console.log('There was an error saving the id')
						this.setState({isLoading:false})
						 } )
			
			
			//this.onPhoneComplete()
		}else{
			this.setState({loginenable:false})
			this.setState({isLoading:false})
			alert('Please enter registered phone number')
		}
      //console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });
   }else{
	   this.setState({loginenable:false})
			this.setState({isLoading:false});
	   alert('Please check your internet connection')
   }
})
		 
		 
		 
		 
		 
		
	}
	
	onNeximoMsgCall = async () =>{
		let urllocal = 'https://api.nexmo.com/verify/json?api_key='+myAppConst.NEXIMOKEY+'&api_secret='+myAppConst.NEXIMOSECRET+'&number='+this.state.phoneneximo+'&code_length=4&pin_expiry=300&brand=Mahimango code'
		 
		 //console.log('url local', urllocal)
		 
		 
		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		
		if(responseJson.status == 0){
			//console.log('requestId'+ responseJson.request_id)
			this.setState({REQUESTID: responseJson.request_id})
			
			this.setState({isLoading:false})
						 
			
			 AsyncStorage.setItem(myAppConst.NEXIMO_REQUEST_ID, responseJson.request_id )
						 .then( ()=>{
							 this.setState({loginenable:false})
						 //console.log('It was saved successfully')
						 this.props.navigation.navigate('Verification',{requestId:this.state.REQUESTID})
						 } )
						 .catch( ()=>{
						 console.log('There was an error saving ')
						 } )
			
			

		}else{
			this.setState({loginenable:false})
			alert(responseJson.error_text)
			this.setState({isLoading:false})
		}
      //console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });
	}
	

	renderAndroid = () => {
    return (
      <View>
        <TouchableOpacity
          onPress={this.onPressDismissAllNotifications}>
          <Text style={styles.paragraph}>
            Dismiss All Notifications
          </Text>
        </TouchableOpacity>
        {this.state.lastNotificationId && <TouchableOpacity
          onPress={this.onPressDismissOneNotification}>
          <Text style={styles.paragraph}>
            Dismiss Notification {this.state.lastNotificationId}
          </Text>
        </TouchableOpacity>}
      </View>
    );
  }
	
 render() {
	 
	 
	 
		return (
		
		
		
		  <View style={styles.container}>
		  
		  
		  
		  
		  <Loader
         loading={this.state.isLoading} />
		  
		   <ImageBackground
			 style={styles.backgroundImage}
			  source={require('../../assets/login_bg.jpg')}
			/>
			<View 
			 style={styles.roundedview}
			>
			 <Image
			 style={styles.logoImage}
			  source={require('../../assets/logo.png')}
			/>
							<Text style={styles.titleText} >{myConstClass.loginuser}</Text>
								
								
							<View>
							
							
							<Text style={styles.phonetext} >
								{myConstClass.userphonenumber}
							</Text>
							
							<View
							style={{flexDirection:'row',marginLeft:30,
			marginRight:20,marginTop:5,
			 }}
							>
							
							
							<TextInput
						  style={styles.inpTextPhoneNumber}
						  maxLength={10}
						  placeholder={myConstClass.registrednumber}
						    value={this.state.phone}
                          onChangeText={this.onPhoneChange}
                          keyboardType="phone-pad"
						  autoFocus = {false}
                          />
						  </View>
						  
						  
						  
						  <TouchableHighlight disabled={this.state.loginenable}
									  style={styles.submit}
									  onPress={this.callWebLogin}
									  underlayColor='#ba2123'>
										<Text style={styles.submitText}>{myConstClass.login}</Text>
						 </TouchableHighlight>
						 </View>
							
				 
      
		  
			</View>
			
			
			
			 
		
		  </View>
		);
	  }
	}

	const styles = StyleSheet.create({
	  container: {
		flex: 1,
		backgroundColor: '#ffffff',
		alignItems: 'center',
		justifyContent: 'center',
		shadowColor: '#d1d3d2',
		shadowOffset: { height: 3, width: 3 },
		shadowOpacity: 0.75,
	    shadowRadius: 1,
		elevation: 10,
		
		
	  },
	  
	   backgroundImage: {
			flex: 1,
			width: '100%',
			
		},
		
		logoImage: {
			
			width: 150,
			height:80,
			marginTop:10,
			justifyContent:'center',
			alignItems:'center',
			alignSelf:'center', 
			
		},
		
		roundedview:{
		
			marginRight:20,
		  marginLeft:20,
			height:510,
			width: 330,
		paddingTop:20,
		paddingBottom:10,
		backgroundColor:'#ffffff',
		borderRadius:10,
		marginBottom:40,
		
		borderColor: '#fff',
		
		 
			position:'absolute'
			
		},
		titleText:{
			  marginTop:20,
			  width:'100%',
			  textAlign: 'center',
			  fontFamily:'museo900-regular-webfont',
                  fontSize: 18,
			  
			
		},
		
		phonetext:{
			  marginTop:30,
			 
			  paddingLeft:45,
			  textAlign: 'left',
			 fontFamily:'museo500-regular-webfont',
              fontSize: 15,
			  	
		},
		
		codetext:{
			 
			  flex:1.3,
			  height:50,
			 
			  
			 fontFamily:'museo500-regular-webfont',
              fontSize: 13,
			 
			  borderColor: '#d3d3d3',
			  alignItems:'center',
			  justifyContent:'center',
			  textAlign:'center',
			  paddingTop:18
			 
			
			  	
		},
		
		inpTextPhoneNumber:{
			flex:1,
			
			
			backgroundColor:'#ffffff',
		   
			marginLeft:5,
			marginRight:5,
			height:40,
			
			
			fontSize:13,
			fontFamily:'museo300-regular-webfont',
			
			borderWidth:1,
			paddingLeft:7,
			borderRadius:7,
			borderColor: '#d3d3d3',
			alignItems:'center',
			justifyContent:'center',
			shadowColor: '#e3e3e3',
									shadowOffset: { height: 2, width: 2 },
									shadowOpacity: 0.5,
									shadowRadius: 1,
									elevation: 3,
			
		},
		
		buttonredsubmit:{
			
			marginTop:20,
			alignItems:'center',
			textAlign:'center',
			height: 40,
			width: 100,
			
			
		},
		submit:{
	 height:45,
	 width:130,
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
	  fontFamily:'museo700-regular-webfont',
	  fontSize:16,
  },
  
  containernew: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Constants.statusBarHeight,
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
