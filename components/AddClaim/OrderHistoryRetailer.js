	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler,AsyncStorage, ToastAndroid  } from 'react-native';
import { NavigationActions } from "react-navigation";
import Loader from '../loader';

import * as myAppConst from '../AppConstants';

import * as myConstClass from '../EnConstant';
	export default class OrderHistoryRetailer extends React.Component {
		
		static navigationOptions = {
		title: '',
		 header: null,
	  };
	  
	  
	   constructor(props) {
		    super(props);
		    this.state= {	          
			  userId:'', 
              totalPageCount:0,
			  currentPage:1,
			  orderHist:[],
			  currendate:'',
			  isLoading: false,
			  
			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
	   }
	 
		static navigationOptions = ({ navigation, screenProps }) => ({
                  //drawerLockMode: 'locked-closed'
});
		
		
		componentWillMount() {
			
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
	
	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {
						
						
						  
						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                               this.getOrderHistory();
                            }.bind(this));
		
						
					  }).done(); 
					  
					  
		
			 
					  
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}
		
		
		handleBackButtonClick() {
			
    this.props.navigation.goBack(null);
	//this.props.navigation.closeDrawer();
	
	
    return true;
}





 getOrderHistory = async () => {
	
	this.setState({isLoading:true})
	 let urllocal = 'https://mypledgeapp.com/ordershow/25?page='+this.state.currentPage;
		 
		 console.log('url local', urllocal)
		 
		 
		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		if(responseJson.success == 1){
			
		
			    this.setState ({orderHist: responseJson.data}, function(){
			                  //alert(this.state.full_code+"");
                             
                            }.bind(this));
		
			
			//this.onPhoneComplete()
		}else{
			
			
			alert('User is not Authorised')
		}
      console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });
	
	
   };
		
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
								
								

								<Text style={{flex:9, textAlign:'center', color:'#000000', fontSize: 18, marginRight:10, fontFamily:'museo900-regular-webfont',  paddingTop: 5}}>{myConstClass.order_history_title}</Text>
								
								
								
						</View>
						
						
						
				</View>
				
				
				 <ScrollView contentContainerStyle={styles.contentContainer}>
				 
				             
							 
							 
							{this.state.orderHist.map((data, key) => (
							 
							 
							 <View
								  style = {{flexDirection: 'row',height:130,  marginLeft:15, marginRight:15, marginTop:12,
								  
								  borderRadius:7, borderWidth: 1, borderColor: '#d3d3d3',
								   
							
									shadowColor: '#e3e3e3',
									shadowOffset: { height: 3, width: 3 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,
								 
								  }}
								  > 
								  
								
									 <View
								      style = {{flexDirection: 'column', flex:9,
                                      paddingLeft:7, paddingRight:3,
									  
									  }}
								       >  
									
										<View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:5}}>{myConstClass.order_history_orderon}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 10,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont'}}>{data.order_date}</Text>
										 
										 </View>
										 
										 <View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:5}}>{myConstClass.order_history_number}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 10,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont' }}>{data.order_id}</Text>
										 </View>
										 
										 <View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:5}}>{myConstClass.order_history_received_from}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 10,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont'}}>{data.distributor}</Text>
										</View>
										 
										 
										 <View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:5}}>{myConstClass.order_history_status}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 10,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont'}}>{data.status}</Text>
										</View>
									 
									 
								   
								  
								</View>
								
								<View
								style = {{flex:1 ,alignSelf:'center', marginRight:7, flex:1,marginRight:7, alignItems:'center', }}
								>
								 <Image
										  style = {{height:25, width:15}}
										 source={require('../../assets/arrow_red.png')}
									 />
									 
								</View>	 
								  	  
						    </View>	  
							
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
  }
	});
