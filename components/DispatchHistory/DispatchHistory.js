	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler  , Alert, AsyncStorage, ToastAndroid} from 'react-native';
import {  Notifications } from 'expo';
import Loader from '../loader';
import { StackActions, NavigationActions } from 'react-navigation';
import * as myAppConst from '../AppConstants';
import * as myConstClass from '../EnConstant';

	export default class DispatchHistory extends React.Component{

		static navigationOptions = {
		title: '',
		 header: null,
	  };


	   constructor(props) {
		    super(props);
		    this.state= {
			            userId:'',
						isLoading: false,
						dispatchHist:[],
						noddata: true,
						user_role:'',
						 comefromdata:'no',
			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.navigateToArchive = this.navigateToArchive.bind(this);
			this.getDispatchHistory = this.getDispatchHistory.bind(this);


	   }

		static navigationOptions = ({ navigation, screenProps }) => ({
                  //drawerLockMode: 'locked-closed'
});


		navigateToArchive(){
			this.props.navigation.navigate('ArchiveOrder');
		}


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

			try{
		var comefrom  = this.props.navigation.state.params.coming_from;


	this.setState ({comefromdata: comefrom}, function(){
			                  //alert(this.state.full_code+"");

                            }.bind(this));
	}catch(error){

	}


			 const { navigation } = this.props;

     this.focusListener = navigation.addListener("didFocus", () => {
       this._notificationSubscription = Notifications.addListener(this._handleNotification);
    });

    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);

	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                               this.getDispatchHistory();
                            }.bind(this));


					  }).done();

					  AsyncStorage.getItem(myAppConst.USER_ROLE).then((value) => {



						  this.setState ({user_role: value+""}, function(){
			                  //alert(this.state.full_code+"");

                            }.bind(this));


					  }).done();
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}


		handleBackButtonClick() {

    if(this.state.comefromdata === 'noti'){
			 this.props.navigation.goBack(null);
			}else {
	this.changeroute();
			}


    return true;
}


getDispatchHistory = async () => {

	this.setState({isLoading:true})
	 let urllocal = 'https://mypledgeapp.com/orderassigned/'+this.state.userId;

		 console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		if(responseJson.success == 1){

			if(responseJson.data.length>0){
				this.setState({noddata: false})
				 this.setState ({dispatchHist: responseJson.data}, function(){

                                         console.log('array data state', this.state.dispatchHist);
                                  }.bind(this));
			}else{
				this.setState({noddata: true})
			}


			//this.onPhoneComplete()
		}else{

			this.setState({noddata: true})
			alert('User is not Authorised')
		}
      console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
	  this.setState({noddata: true})
    });


   };

    detailPage(data){
	     console.log('id',data.order_id)


				 this.props.navigation.navigate("AddKaryanaStoreDispatchHistory", {
			name: "OrderHistoryRetailer",
			onSelect1: this.onSelect1,
			orderId:data.order_id,
			storename: data.assigned_user,
			status: data.status,
            });


   }


   onSelect1 = data => {
                     console.log('data cart', data)


					AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                               this.getDispatchHistory();
                            }.bind(this));


					  }).done();




  };



    changeroute= ()=>{


									  if(this.state.user_role == 6 || this.state.user_role == 5 || this.state.user_role == 4){





														 const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'Drawer1' })],
								});
								this.props.navigation.dispatch(resetAction);


						  }
						  else if(this.state.user_role == 7){



									const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'Drawer2' })],
								});
								this.props.navigation.dispatch(resetAction);


						  }else if(this.state.user_role == 8){





														const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'Drawer3' })],
								});
								this.props.navigation.dispatch(resetAction);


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


						  <View style={{ flex:8, flexDirection:'row', marginTop:15}}>
								  <TouchableOpacity activeOpacity={.5} onPress={this.handleBackButtonClick} style={{flex:1,alignItems:'flex-start',}}>
									<Image
									  style = {{height:25, width:25, marginLeft: 5, marginTop: 5, alignSelf:'center'}}
									 source={require('../../assets/back.png')}
								 />
								</TouchableOpacity>



								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18, paddingRight:5, fontFamily:'museo900-regular-webfont',  paddingTop: 5}}>{myConstClass.dispatch_order_title}</Text>



						</View>



				</View>


				 <ScrollView contentContainerStyle={styles.contentContainer}>

				{this.state.noddata &&

					 <View
					 style = {{alignItems:'center', justifyContent:'center', height:400}}
					 >

					  <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 18,  height:25, marginTop: 70, fontFamily:'museo500-regular-webfont', textAlign:'center'}}>No result found</Text>

										 </View>
				 }




				             { !this.state.noddata && this.state.dispatchHist.map((data, key) => (

							  <TouchableOpacity activeOpacity={.5} onPress={this.detailPage.bind(this, data)} style={{flex:1,alignItems:'flex-start',}} key={key}>


							  <View
								  style = {{flexDirection: 'row',height:115,  marginLeft:20, marginRight:20,

								  borderRadius:10, borderWidth: 1, borderColor: '#d3d3d3',


									shadowColor: '#e3e3e3',
									shadowOffset: { height: 3, width: 3 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,
									marginTop:12


								  }}
								  >


									 <View
								      style = {{flexDirection: 'column', flex:2.6,

									   borderBottomLeftRadius:10,
									   borderTopLeftRadius: 10,

									  backgroundColor:'#e8e8e8',

									  justifyContent:'center',
									  flexDirection:'column',
									  }}
								       >
									         <View
											 style = {{marginLeft:7}}
											 >
											 <Image
												  style = {{height:25, width:25, }}
												 source={require('../../assets/clndr.png')}
								              />

											 </View>

									        <View style={{ marginTop:7, marginLeft:7}}>
											 <Text style={{ color:'#ff0000', fontSize: 14, paddingRight:5, fontFamily:'museo900-regular-webfont', }}>{data.order_date.split(',')[1].trim()}</Text>
											 </View>

											 <View style={{ marginTop:5, marginLeft:7}}>
											 <Text style={{  color:'#ff0000', fontSize: 14, paddingRight:5, fontFamily:'museo500-regular-webfont', }}>{data.order_date.split(',')[0].trim()}{","+data.order_date.split(',')[2].trim()}</Text>
											 </View>

											 <View style={{ marginTop:5, marginLeft:7}}>
											 <Text style={{  color:'#ff0000', fontSize: 14, paddingRight:5, fontFamily:'museo500-regular-webfont', }}>{data.ordertime}</Text>
											 </View>




										 </View>


										  <View
								      style = {{flexDirection: 'column', flex:7.4,
                                      padding:7, paddingRight:3,
									    borderRadius:12,
									  backgroundColor:'#ffffff',
									   justifyContent:'center',
									  flexDirection:'column',
									  }}
								       >

									     <View style={{ flex:7,  marginTop:7, marginLeft:5  }}>

											 <Text style={{ color:'#000000', fontSize: 15, paddingRight:5, fontFamily:'museo500-regular-webfont', }}>Order By</Text>

											 <Text style={{ color:'#585858', fontSize: 14, paddingRight:5, fontFamily:'museo500-regular-webfont', marginTop:7}}>{ data.order_by.charAt(0).toUpperCase() + data.order_by.slice(1)}</Text>



										 </View>





									         <View style={{ flex:3, flexDirection:'row', justifyContent:'center' , marginBottom:5}}>


												 <View style={{ flex:4, flexDirection:'row',  alignItems:'center' }}>



											 { data.status  == '5' &&
											               <View
															  style = {{marginLeft:5, flexDirection:'row'}}
															 >



															 <Image
																  style = {{height:25, width:25, }}
																 source={require('../../assets/hold.png')}
															  />

															  <Text style={{ color:'#000000', fontSize:12,  fontFamily:'museo500-regular-webfont', marginLeft: 5,marginTop:5}}>Archived</Text>
															 </View>

											 }


											  { data.status  == '4' &&
											               <View
															 style = {{marginLeft:5, flexDirection:'row'}}
															 >



															 <Image
																  style = {{height:25, width:25, }}
																 source={require('../../assets/delivered.png')}

															  />

															  <Text style={{ color:'#000000', fontSize:12,  fontFamily:'museo500-regular-webfont', marginLeft: 5, marginTop:5}}>Delivered</Text>
															 </View>

											 }



											  { data.status  == '2'  &&
											               <View
															 style = {{marginLeft:5, flexDirection:'row'}}
															 >



															 <Image
																  style = {{height:25, width:25, }}
																 source={require('../../assets/in-transit.png')}
															  />

															 <Text style={{ color:'#000000', fontSize:12,  fontFamily:'museo500-regular-webfont', marginLeft: 5, marginTop:5}}>Dispatch</Text>
															 </View>

											 }

											  {  data.status  == '3'  &&
											               <View
															 style = {{marginLeft:5, flexDirection:'row'}}
															 >



															 <Image
																  style = {{height:25, width:25, }}
																 source={require('../../assets/hold.png')}
															  />

															  <Text style={{ color:'#000000', fontSize:12,  fontFamily:'museo500-regular-webfont', marginLeft: 5,marginTop:5}}> Hold</Text>
															 </View>

											 }


											  {  data.status  == '1'   &&
											               <View
															 style = {{marginLeft:5, flexDirection:'row'}}
															 >



															 <Image
																  style = {{height:25, width:25, }}
																 source={require('../../assets/in-process.png')}
															  />

															  <Text style={{ color:'#000000', fontSize:12,  fontFamily:'museo500-regular-webfont', marginLeft: 5,marginTop:5}}>In Process</Text>
															 </View>


											 }



											  { data.status  == '0 ' &&
											               <View
															  style = {{marginLeft:5, flexDirection:'row'}}
															 >



															 <Image
																  style = {{height:25, width:25, }}
																 source={require('../../assets/pending.png')}
															  />
															  <Text style={{ color:'#000000', fontSize:12,  fontFamily:'museo500-regular-webfont', marginLeft: 5, textAlign:'center', marginTop:5}}>Pending</Text>

															 </View>



											 }

											       </View>





												     { data.status  != '4' &&
												   <View style={{ flex:6, flexDirection:'row',    alignItems:'center',  }}>

											               <View
															 style = {{marginLeft:5}}
															 >
															 <Image
																  style = {{height:45, width:45, }}
																 source={require('../../assets/edit_order.png')}
															  />


															 </View>

															 <Text style={{ color:'#000000', fontSize:12,  fontFamily:'museo500-regular-webfont', marginLeft:3}}>Edit Order</Text>

											       </View>
													 }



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
  }
	});
