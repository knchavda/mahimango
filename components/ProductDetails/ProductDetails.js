	import React from 'react';
	import { StyleSheet, Text, View,Image,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler ,AsyncStorage  } from 'react-native';
import Loader from '../loader';
import {  Notifications } from 'expo';
import * as myAppConst from '../AppConstants';
import * as myConstClass from '../EnConstant';
	export default class ProductDetails extends React.Component {
		
		static navigationOptions = {
		title: '',
		 header: null,
	  };
	  
	  
	   constructor(props) {
		    super(props);
			 this.arr = [],	  
		    this.state= { 
			      productdetailsarr: [],
				  noddata: false,
				  isLoading:false,
				  user_role:'',
				  uniqueId:'',
			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.prddetails = this.prddetails.bind(this);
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
		var data  = this.props.navigation.state.params.productdata;
		//var uniqueId = this.props.navigation.state.params.uniquer_id
	
	this.setState({productdetailsarr:data})
	//this.setState({uniqueId:uniqueId})
	
	
	}catch(error){
		
	}
	
	
	
	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {
						
						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                               //this.getData()
                            }.bind(this));
		
						
					  }).done(); 
					  
					  
					   AsyncStorage.getItem(myAppConst.USER_ROLE).then((value) => {
						
						  this.setState ({user_role: value+""}, function(){
			                  
                              
                            }.bind(this));
		
						
					  }).done(); 
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}



getData = async () => {
	
	this.setState({isLoading:true})
	 let urllocal = myAppConst.BASE_URL+'gettargetproducts/'+this.state.uniqueId
		 console.log('url local', urllocal)
		 
		 
		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		if(responseJson.status == true){
			
			this.setState({noddata: false})
			if(responseJson.data.length>0){
			
			               this.setState({productdetailsarr:data})
							
			}else{
				
				this.setState({noddata: true})
				
			}
			
			
			
			
			//this.onPhoneComplete()
		}else{
			
			this.setState({noddata: true})
			
		}
      console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });
	
	
   };



 prddetails(){
			   
			   if(this.state.user_role == 4|| this.state.user_role == 5|| this.state.user_role == 6)
			   {
	   
		 this.props.navigation.navigate("PlaceOrderDist");
			   }else if(this.state.user_role == 7)
			   {
				   
				    this.props.navigation.navigate("PlaceOrder");
			   }
	   
   }
		
		
		handleBackButtonClick() {
			
	 this.props.navigation.goBack(null);
			
	
    return true;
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
						  
						  
						  <View style={{ flex:8, flexDirection:'row', marginTop:15}}>
								  <TouchableOpacity activeOpacity={.5} onPress={this.handleBackButtonClick} style={{flex:1,alignItems:'flex-start',}}>
									<Image
									  style = {{height:25, width:25, marginLeft: 5, marginTop: 5, alignSelf:'center'}}
									 source={require('../../assets/back.png')}
								 />
								</TouchableOpacity>	
								
								

								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18, paddingRight:5, fontFamily:'museo900-regular-webfont',  paddingTop: 5}}>{myConstClass.productdetails}</Text>
								
								<TouchableHighlight style={{flex: 1,marginRight:7, marginTop:5}} onPress={this.prddetails}>
						   <Image
							  style = {{height:23, width:23,alignSelf:'center'}}
					       source={require('../../assets/add.png')}
						  />
						  </TouchableHighlight>
								
								
								
								
								
						</View>
						
						
						
				</View>
				
				
				 <ScrollView contentContainerStyle={styles.contentContainer}
				 
				 onScroll={event => { 
					this.yOffset = event.nativeEvent.contentOffset.y
					console.log('y offset'+this.yOffset)
				  }}
				  onScrollEndDrag={event => { 
					this.yOffset = event.nativeEvent.contentOffset.y
					
					
					if(this.yOffset >= 225){
					if(this.state.totalPageCount > this.state.currentPage){
						
						var page = this.state.currentPage;
						    page = page+1;
							console.log('page count'+ page);
						
							  this.setState ({currentPage: page}, function(){
											 
											
											}.bind(this));
								
								
								
							}
					}
					
				  }}
				 
				 
				 >
				 
				 
				 
				 
				 
				
				             {!this.state.noddata && this.state.productdetailsarr.map((data, key) => (
				             
						<TouchableOpacity activeOpacity={.5}  style={{flex:1,alignItems:'flex-start',}} 
                           key = {key}
						> 
							 <View
								  style = {{flexDirection: 'row',height:140, 
								  
								  borderRadius:7, borderWidth: 1, borderColor: '#d3d3d3',
								   
							
									shadowColor: '#e3e3e3',
									shadowOffset: { height: 3, width: 3 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,
									 marginTop:10,
									 marginLeft:7,
									 marginRight:7
									 
								 
								  }}
								  > 
								  
								  <View
									style = {{ flex:2.5, alignItem:'center', justifyContent:'center' }}  
									>
													<Image
													  style = {{height:60, width:60, alignSelf:'center' }}
													 source={{uri: data.product_image}}
													/>
												   </View>
									 <View
								      style = {{flexDirection: 'column',
                                      paddingLeft:3, paddingRight:3, marginTop:7,
									   flex:7.5,
									    paddingLeft:8
									   
									  }}
								       >  
									   
									   
									     <View
											 style = {{flexDirection: 'row',  marginTop:5, }}
													  > 
								  
									            			
									
									
								           <View
												  style = {{alignItems:'center', }}>
												  <Text style={{color:'#000', fontSize: 15,   fontFamily:'museo500-regular-webfont',   paddingRight:3}}>Points:</Text>
													 </View>
									
										   <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',   paddingRight:5}}>{data.points}</Text>
								  
								  </View>	
								  
									   
									    
								   <View
											 style = {{flexDirection: 'row',   marginTop:7 }}
													  > 
								  
												  
									 
									 
								         
												  
												   <View
												  style = {{alignItems:'center', }}>
												  <Text style={{color:'#000', fontSize: 15,   fontFamily:'museo500-regular-webfont',   paddingRight:3}}>Type:</Text>
													 </View>
												  
													
										   
										   <Text style={{color:'#000', fontSize: 14,   fontFamily:'museo300-regular-webfont',   paddingRight:5}}>{data.product_type == null ? 'N/A': data.product_type}</Text>
								  
								  </View>
								  
								  
								  <View
											 style = {{flexDirection: 'row',   marginTop:7 }}
													  > 
								  
												  
									 
									 
								         
												  
												   <View
												  style = {{alignItems:'center', }}>
												  <Text style={{color:'#000', fontSize: 15,   fontFamily:'museo500-regular-webfont',   paddingRight:3}}>Brand:</Text>
													 </View>
												  
													
										   
										   <Text style={{color:'#000', fontSize: 14,   fontFamily:'museo300-regular-webfont',   paddingRight:5}}>{data.product_brand == null ? 'N/A': data.product_brand}</Text>
								  
								  </View>
								  
								  
								  <View
											 style = {{flexDirection: 'row',   marginTop:7 }}
													  > 
								  
												  
									 
									 
								         
												  
												   <View
												  style = {{alignItems:'center', }}>
												  <Text style={{color:'#000', fontSize: 15,   fontFamily:'museo500-regular-webfont',   paddingRight:3}}>Flavours:</Text>
													 </View>
												  
													
										   
										   <Text style={{color:'#000', fontSize: 14,   fontFamily:'museo300-regular-webfont',   paddingRight:5}}>{data.product_flavours == null ? 'N/A': data.product_flavours}</Text>
								  
								  </View>
								  
								  
								  <View
											 style = {{flexDirection: 'row',   marginTop:7 }}
													  > 
								  
												  
									 
									 
								         
												  
												   <View
												  style = {{alignItems:'center', }}>
												  <Text style={{color:'#000', fontSize: 15,   fontFamily:'museo500-regular-webfont',   paddingRight:3}}>Size:</Text>
													 </View>
												  
													
										   
										   <Text style={{color:'#000', fontSize: 14,   fontFamily:'museo300-regular-webfont',   paddingRight:5}}>{data.product_size == null ? 'N/A': data.product_size}</Text>
								  
								  </View>
								  
								  
								  
								  
								  
								  
								  
								  
								 </View>
								  </View>
															
							</TouchableOpacity>
				           ))}

				 					 
							
				 
				            
							 
							
							 
							 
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
    backgroundColor:'#ff0000',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#ff0000',
	alignSelf:'center',
	
  },
  submitText:{
      color:'#fff',
      textAlign:'center',
  },
  submitText:{
      color:'#fff',
      textAlign:'center',
	  fontSize:11,
  },
  
  order:{
	 height:40,
	 width: 100,
	 flexDirection:'row',
    
    backgroundColor:'#ba2123',
    borderRadius:7,
    borderWidth: 1,
	marginRight:5,
    borderColor: '#ba2123',
	alignItems:'center', 
	justifyContent:'center',
	 shadowColor: '#e3e3e3',
						  shadowOffset: { height: 2, width: 2 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,
	
  },
	});
