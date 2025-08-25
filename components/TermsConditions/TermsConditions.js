	import React from 'react';
	import { StyleSheet, Text, View,Image,TouchableOpacity, ScrollView, BackHandler  } from 'react-native';
import {  Notifications } from 'expo';
import * as myConstClass from '../EnConstant';

	export default class TermsConditions extends React.Component {
		
		static navigationOptions = {
		title: '',
		 header: null,
	  };
	  
	  
	   constructor(props) {
		    super(props);
			 this.arr = [],	  
		    this.state= { 
			
			terms:''
             
			              
			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			//this.prddetails = this.prddetails.bind(this);
			//this.navigatedetailpage = this.navigatedetailpage.bind(this);
			
			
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
			
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
	
	try{
		
	
	   var term =  this.props.navigation.state.params.terms;
	   console.log('terms', term);
	   
	   this.setState({terms: term})
	
	
	}catch(error){
		
	}
	
	
	
	
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}
		
		
	
handleBackButtonClick() {
			
    this.props.navigation.goBack(null);
    
	//this.props.navigation.closeDrawer();
	
	
    return true;
}

   

		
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
								  <TouchableOpacity activeOpacity={.5} onPress={this.handleBackButtonClick} style={{flex:1,alignItems:'flex-start',}}>
									<Image
									  style = {{height:25, width:25, marginLeft: 5, marginTop: 5, alignSelf:'center'}}
									 source={require('../../assets/back.png')}
								 />
								</TouchableOpacity>	
								
								

								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18, paddingRight:5, fontFamily:'museo900-regular-webfont',  paddingTop: 5}}>{myConstClass.Terms_conditions}</Text>
								
								
								
								
								
								
								
								</View>
						
						
						
				</View>
				
				
				 <ScrollView contentContainerStyle={styles.contentContainer}
				 
				
				
				 
				 
				 >
				 
				 
				 
				 
				       <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 14,  fontFamily:'museo500-regular-webfont', flexWrap: 'wrap', }}>{this.state.terms}</Text>
							
							 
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
  
  
   track:{
	height:40,
	 width: 140,
	 flexDirection:'row',
    
    backgroundColor:'#e39d03',
   borderRadius:7,
    borderWidth: 1,
    borderColor: '#e39d03',
	alignItems:'center', 
	justifyContent:'center',
	marginLeft:7,
	 shadowColor: '#e3e3e3',
						  shadowOffset: { height: 2, width: 2 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,
	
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
    borderColor: '#ff0000',
	alignSelf:'center',
	
  },
  submitText:{
      color:'#fff',
      textAlign:'center',
  },
  
  submit1:{
	 height:45,
	 width:150,
    marginRight:10,
    marginLeft:10,
    marginTop:20,
    paddingTop:10,
    paddingBottom:10,
    backgroundColor:'#d3d3d3',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#d3d3d3',
	alignSelf:'center',
	
  },
  submitText1:{
      color:'#ffffff',
      textAlign:'center',
  }
  
  
	});
