	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView , BackHandler, Linking,AsyncStorage, ToastAndroid } from 'react-native';
    import {  Notifications } from 'expo';
	import * as myConstClass from '../EnConstant';
	
	import * as Permissions from 'expo-permissions';
	import { BarCodeScanner } from 'expo-barcode-scanner';
	import Loader from '../loader';
	import * as myAppConst from '../AppConstants';
	export default class QrCodeScanner extends React.Component {
		
		static navigationOptions = {
		title: '',
		 header: null,
	  };
	  
	  
	   constructor(props) {
		    super(props);
		    this.state= { myprofiletext: 'Scan QR Code',
			 qrcode: '',
			 userId:'',
			 user_role:'',
			 hasCameraPermission: null, 
             isLoading: false,	
isWebServicecall: false,			 
			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.handleBarCodeScanned = this.handleBarCodeScanned.bind(this);
			
	   }
	   
	   
	    onBarCodeRead = (e) => this.setState({qrcode: e.data});
	 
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
	
	
	 AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {
						
						
						  
						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                             console.log("userId=="+value,this.state.userId+"")
							 
                            }.bind(this));
		
						
					  }).done();

AsyncStorage.getItem(myAppConst.USER_ROLE).then((value) => {
						
						
						  
						  this.setState ({user_role: value+""}, function(){
			                  //alert(this.state.full_code+"");
                             console.log("userId=="+value,this.state.user_role+"")
							 
                            }.bind(this));
		
						
					  }).done();
					  
	
	
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}
		
		async componentDidMount() {
    const { status } = await Permissions.askAsync(Permissions.CAMERA);
    this.setState({ hasCameraPermission: status === 'granted' });
    }
		
		
		handleBackButtonClick() {
    this.props.navigation.goBack(null);
    return true;
}
	
	/*handleBarCodeScanned = ({ type, data }) => {
    alert(`Bar code with type ${type} and data ${data} has been scanned!`);
  }*/
	handleBarCodeScanned = ({ type, data }) => {
    //alert('Bar code with type ${type} and data ${data} has been scanned!');
	console.log('qr code is', type+"---"+data)
   
   
    
		 this.setState ({qrcode: 'TETRA '}, function(){
			                
							if(!this.state.isWebServicecall){
								this.apidatascan();
							}
							
                            
							
							}.bind(this));
	
     
	
  }
  
  
  apidatascan(){
		this.setState({isLoading:true})
		this.setState({isWebServicecall:true})
		
		   let urllocal = myAppConst.BASE_URL+'scanqr/'+this.state.userId+'?qr_code='+this.state.qrcode;
		 
		
		 console.log('url local', urllocal)
		 
		 
		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		 this.setState({isLoading:false})
		 console.log('response', responseJson)
		if(responseJson.status == true){
			
			
			 ToastAndroid.showWithGravity(
								  responseJson.data,
								  ToastAndroid.SHORT,
								  ToastAndroid.CENTER,
								);
			this.handleBackButtonClick();
			 
			
		}else{
			//alert('User is not Authorised')
			 ToastAndroid.showWithGravity(
								  responseJson.data,
								  ToastAndroid.SHORT,
								  ToastAndroid.CENTER,
								);
								this.setState({isWebServicecall:false})
								this.handleBackButtonClick();
		}
      console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	   this.setState({isLoading:false})
    });
		
	}
  
  
		
	  render() {
		  
		    const { hasCameraPermission } = this.state;

			if (hasCameraPermission === null) {
			  return <Text>Requesting for camera permission</Text>;
			}
			if (hasCameraPermission === false) {
			  return <Text>No access to camera</Text>;
			}
		  
		return (
		  <View style={styles.wrapper}>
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
								  <TouchableOpacity activeOpacity={.5} onPress={this.handleBackButtonClick} style={{flex:1,alignItems:'flex-start', }}>
									<Image
									  style = {{height:25, width:25, marginLeft: 5, marginTop: 5, alignSelf:'center'}}
									 source={require('../../assets/back.png')}
								 />
								</TouchableOpacity>	
								
								

								<Text style={{flex:9, textAlign:'center', color:'#000000', fontSize: 18, fontFamily:'museo900-regular-webfont',  paddingTop:5 }}>{myConstClass.qr_code_screen}</Text>
						</View>
						
				</View>
				<View style={{ flex: 1 }}>
				 <BarCodeScanner
       onBarCodeScanned={this.handleBarCodeScanned}
        style={[StyleSheet.absoluteFill, styles.container]}
      >
        <View style={styles.layerTop} />
        <View style={styles.layerCenter}>
          <View style={styles.layerLeft} />
			<View style={styles.TopLeftCorner} />
          <View style={styles.focused} />
		  <View style={styles.TopRightCorner} />
		  <View style={styles.bottomLeftCorner} />
		  <View style={styles.bottomRightCorner} />
          <View style={styles.layerRight} />
		 </View>
		
        <View style={styles.layerBottom} />
</BarCodeScanner>
</View>
				
				
		  
		  </View>
		);
	  }
	}
const opacity = 'rgba(0, 0, 0, .6)';
	const styles = StyleSheet.create({
		wrapper:{
		flex:1	
		},
	  
	 container: {
    flex: 1,
    flexDirection: 'column'
  },
  layerTop: {
    flex: 0.5,
    backgroundColor: opacity
  },
  layerCenter: {
    flex: 1,
    flexDirection: 'row',
  },
  layerLeft: {
    flex: 1,
    backgroundColor: opacity
  },
  focused: {
    flex: 10
  },
  layerRight: {
    flex: 1,
    backgroundColor: opacity
  },
  layerBottom: {
    flex: 0.5,
    backgroundColor: opacity
},
TopRightCorner:{
	borderRightWidth:1,borderTopWidth:1,borderColor:'#fff',height:12,width:12
},
TopLeftCorner:{
borderLeftWidth:1,borderTopWidth:1,borderColor:'#fff',height:12,width:12
},
bottomRightCorner:{
	borderRightWidth:1,borderBottomWidth:1,borderColor:'#fff',height:12,width:12,position:'absolute',bottom:0,right:32
},
bottomLeftCorner:{
	borderLeftWidth:1,borderBottomWidth:1,borderColor:'#fff',height:12,width:12,position:'absolute',bottom:0,left:33
}
  
  
	});
