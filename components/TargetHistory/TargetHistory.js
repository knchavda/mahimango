	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView , BackHandler, Linking,} from 'react-native';
    import * as myConstClass from '../EnConstant';
	import {  Notifications } from 'expo';
	export default class TargetHistory extends React.Component {
		
		static navigationOptions = {
		title: '',
		 header: null,
	  };
	  
	  
	   constructor(props) {
		    super(props);
		    this.state= { myprofiletext: 'Target History',
			 qrcode: '',
			              
			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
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
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}
		
		
		handleBackButtonClick() {
    this.props.navigation.goBack(null);
    return true;
}
	/* 	onSuccess(e) {
    Linking
      .openURL(e.data)
      .catch(err => console.error('An error occured', err));
  } */
		
	  render() {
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
								
								

								<Text style={{flex:9, textAlign:'center', color:'#000000', fontFamily:'museo900-regular-webfont', fontWeight:'bold',  paddingTop: 5, marginRight:13, fontSize:18}}>{myConstClass.title_target_history}</Text>
						</View>
						
				</View>
				
				
				
				<Text style={{textAlign:'center', color:'#000000', fontSize: 18, fontFamily:'museo700-regular-webfont', height:30, marginTop: 20}}>December 2018</Text>
				
				<View 
				style = {{flexDirection:'row', justifyContent:'center', alignItems:'center',  marginTop: 8, }}
				>
				
				<Text style={{ textAlign:'center', color:'#000000', fontSize: 16, fontFamily:'museo500-regular-webfont', height:30,}}>{myConstClass.targetpoint}</Text>
				
				<Text style={{ textAlign:'center', color:'#ff0000', fontSize: 18, fontFamily:'museo700-regular-webfont', height:30, marginLeft:4}}>250 Points</Text>
				
				
				</View>
				
				
				
				<View 
				style = {{flexDirection:'row', justifyContent:'center', alignItems:'center',  marginTop: 15, }}
				>
				
				 <Image
							  style = {{height:60, width: '80%'}}
					       source={require('../../assets/bar.png')}
						  />
				
				
				
				
				</View>
				
				
				<View 
				style = {{flexDirection:'row',   marginTop: 30, justifyContent:'center', alignItems:'center',
                    
				}}
				>
				
				<View  
				style = {{alignItems:'center', justifyContent:'center',
				     
				}}
				>
				 <Image
						   style = {{height:10, width:10, alignSelf :'center'}}
					       source={require('../../assets/yellow.png')}
						  />
					
				
				</View>
				<Text style={{  color:'#000000', fontSize: 14, fontFamily:'museo300-regular-webfont', paddingLeft:5,
				    
				
				
				}}>{myConstClass.completed}</Text>	  
						  
				
				</View>
				
				<View 
				style = {{flexDirection:'row', justifyContent:'center', alignItems:'center',  marginTop: 10, marginRight:18 }}
				>
				
				<View  
				style = {{alignItems:'center', justifyContent:'center',
				     
				}}
				>
				 <Image
						   style = {{height:10, width:10}}
					       source={require('../../assets/red.png')}
						  />
					
				
				</View>
				<Text style={{ color:'#000000', fontSize: 14, fontFamily:'museo300-regular-webfont',paddingLeft:5,}}>{myConstClass.pending}</Text>	  
						  
				
				</View>
				
				<View 
				style = {{flexDirection:'row', justifyContent:'center', alignItems:'center',  marginTop: 16 }}
				>
				
				<Text style={{ textAlign:'center', color:'#000000', fontSize: 14, fontFamily:'museo300-regular-webfont', height:30,}}>{myConstClass.only}</Text>
				
				<Text style={{ textAlign:'center', color:'#ff0000', fontSize: 15, fontFamily:'museo500-regular-webfont', height:30, marginLeft:2}}>122 Points</Text>
				
				<Text style={{ textAlign:'center', color:'#000000', fontSize: 14, fontFamily:'museo300-regular-webfont', height:30, marginLeft:3}}>{myConstClass.left_month}</Text>
				
				</View>
				
				
				<View 
				style = {{flexDirection:'row', justifyContent:'center', alignItems:'center',  marginTop: 8, }}
				>
				
				<Text style={{ textAlign:'center', color:'#000000', fontSize: 14, fontFamily:'museo300-regular-webfont', height:30,}}>{myConstClass.complete_target}</Text>
				
				
				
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
	  
	  container1: {
    flex: 1,
    flexDirection: 'row',
  },
  preview: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center'
},
	  
	 centerText: {
    flex: 1,
    fontSize: 18,
    padding: 32,
    color: '#777',
  },
  textBold: {
    fontWeight: '500',
    color: '#000',
  },
  buttonText: {
    fontSize: 21,
    color: 'rgb(0,122,255)',
  },
  buttonTouchable: {
    padding: 16,
  },
  
  
	});
