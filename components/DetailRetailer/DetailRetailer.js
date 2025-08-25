	import React from 'react';
	import { StyleSheet, Text, View,Image,TouchableHighlight,TouchableOpacity, BackHandler,AsyncStorage,} from 'react-native';
import * as myConstClass from '../EnConstant';
import {  Notifications } from 'expo';
import Loader from '../loader';
import * as myAppConst from '../AppConstants';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

	export default class DetailRetailer extends React.Component {

		static navigationOptions = {
		title: '',
		 header: null,
	  };


	   constructor(props) {
		    super(props);
		    this.state= {
			loginenable: false,
			  userId:'',

			  isLoading:false,
			  isWebServiceCall: false,
			  userObj:'',
			user_role:'', noddata: false,
		   dataRetailerList:[],

			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.callAddCustomer = this.callAddCustomer.bind(this);
			this.navigateToArchive = this.navigateToArchive.bind(this)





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




	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {


						   var userdata = this.props.navigation.state.params.userobj;
						   console.log('userdata', userdata)
this.setState({userObj:userdata})

						    AsyncStorage.getItem(myAppConst.USER_ROLE).then((value) => {



						  this.setState({user_role: value})

						  //alert(this.state.user_role);


					  }).done();

						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                        console.log(this.state.userId);
												  console.log(userdata);
							        this.setState({userObj:userdata})
this.getData();

                            }.bind(this));




					  }).done();
						  //this.getData();
}
getData = async () => {
	 let urllocal = 'https://mypledgeapp.com/getallsalesmans/'+this.state.userId+"?rid="+this.state.userObj.id
     return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		console.log('valu1111111=',responseJson);
		this.setState({isLoading:false})
		if(responseJson.success == true){
			if(responseJson.data.length>0){
			this.setState({noddata: false})
			this.setState ({dataRetailerList: responseJson.data}, function(){

                                         //console.log('array data state', this.state.dataRetailerList);
                                  }.bind(this));
			}else{
				this.setState({noddata: true})
			}
			//this.onPhoneComplete()
		}else{
			this.setState({noddata: true})
			//alert('No salesman found')
		}
      //console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });
};
componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}


		handleBackButtonClick() {
    this.props.navigation.goBack(null);
    return true;
}

navigateToArchive(){
	this.props.navigation.navigate('ArchiveOrder')


}


callAddCustomer() {


	 console.log('value', this.state.vlaueitm)
	 this.props.navigation.navigate('UpdateUserList')


	 this.props.navigation.navigate("UpdateUserList", {
    name: "RetailerList",

	retid:this.state.userObj.id,

  });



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



								{this.state.user_role == '4' &&

								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18,  fontFamily:'museo900-regular-webfont',  paddingTop: 5, paddingRight:20}}>Shopmen</Text>
								}

								{this.state.user_role == '5' &&

								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18,  fontFamily:'museo900-regular-webfont',  paddingTop: 5, paddingRight:20}}>Shopmen</Text>
								}

								{this.state.user_role == '6' &&

								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18,  fontFamily:'museo900-regular-webfont',  paddingTop: 5, paddingRight:20}}>Shopmen</Text>
								}

								{this.state.user_role == '7' &&

								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18,  fontFamily:'museo900-regular-webfont',  paddingTop: 5, paddingRight:20}}>Shopmen</Text>
								}




						</View>



				</View>


				<KeyboardAwareScrollView ref='scroll' extraHeight={0} enableOnAndroid={true} keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.contentContainer}



>
				 <View
							  style = {{height:120, width:120, alignSelf:'center',borderRadius: 60, overflow: 'hidden',borderColor:'#d3d3d3', borderWidth:0.5}}
							 >

							  <Image
									  style = {{height:120, width:120, alignSelf:'center'}}
									 source={{uri: this.state.userObj.image}}/>

							 </View>






	  <Text style={{ color:'#000', fontSize: 15, fontFamily:'museo700-regular-webfont', textAlign:'center' ,height:25,marginTop:10 ,paddingRight:5}}>{this.state.userObj.name}</Text>


							          <View
											 style = {{flexDirection: 'row', alignItems:'center' , marginTop:15 }}
													  >

												   <View
												  style = {{alignItems:'center', }}>
												  <Image
														  style = {{height:20, width:20}}
														 source={require('../../assets/shop.png')}
													 />
													 </View>

								           <Text style={{color:'#000', marginLeft:5 ,fontSize: 15,   fontFamily:'museo700-regular-webfont',   }}>{myConstClass.retailer_shop_name} </Text>

										   <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',  paddingRight:5, textAlign:'left' }}> {this.state.userObj.ShopName == null? 'N/A': this.state.userObj.ShopName} </Text>

								  </View>


								   <View
											 style = {{flexDirection: 'row', marginTop:15, alignItems:'center',  }}
													  >

												   <View
												  style = {{alignItems:'center', }}>
												  <Image
														  style = {{height:20, width:20}}
														 source={require('../../assets/address.png')}
													 />
													 </View>

								           <Text style={{color:'#000', marginLeft:5 ,fontSize: 15,   fontFamily:'museo700-regular-webfont',   }}>{myConstClass.shop_address} </Text>

										   <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',   paddingRight:5}}> {this.state.userObj.Address == null? 'N/A': this.state.userObj.Address} </Text>

								  </View>


								   <View
											 style = {{flexDirection: 'row', marginTop:15, alignItems:'center', }}
													  >

												   <View
												  style = {{alignItems:'center', }}>
												  <Image
														  style = {{height:25, width:20}}
														 source={require('../../assets/phone_new.png')}
													 />
													 </View>

								           <Text style={{color:'#000', marginLeft:5 ,fontSize: 15,   fontFamily:'museo700-regular-webfont',   }}>{myConstClass.mobile_number} </Text>

										   <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',  paddingRight:5 }}> {this.state.userObj.Mobile == null? 'N/A': this.state.userObj.Mobile}</Text>

								  </View>


								   <View
											 style = {{flexDirection: 'row', marginTop:15, alignItems:'center', }}
													  >

												   <View
												  style = {{alignItems:'center', }}>
												  <Image
														  style = {{height:24, width:20}}
														 source={require('../../assets/gst1.png')}
													 />
													 </View>

								           <Text style={{color:'#000', marginLeft:5 ,fontSize: 15,   fontFamily:'museo700-regular-webfont',   }}>GSTIN: </Text>

										   <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',  paddingRight:5 }}> {this.state.userObj.gstNo == null? 'N/A': this.state.userObj.gstNo}</Text>

								  </View>
									{/*this.state.noddata &&
							 		 <View
							 		 style = {{alignItems:'center', justifyContent:'center', height:400}}
							 		 >
							 			<Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 18,  height:25, marginTop: 70, fontFamily:'museo500-regular-webfont', textAlign:'center'}}>No result found</Text>
							 		 </View>
							 	 */}
							 	 { /*!this.state.noddata &&     this.state.dataRetailerList.map((data, key) => (
							 					<View   style={{flex:1,alignItems:'flex-start',}} key = {key} >
							 					 <View
							 							style = {{flexDirection: 'row',height:50,  marginLeft:20, marginRight:20,

							 								 borderRadius:10, borderWidth: 1, borderColor: '#d3d3d3',
							 								shadowColor: '#000',
							 							shadowOffset: { height: 1, width: 1 },
							 							shadowOpacity: 2,
							 							shadowRadius: 1,
							 							elevation: -1,
							 							marginTop:12}}>

							 						<View
							 						style = {{  flex:8
							 							, alignItems:'center', justifyContent:'center',
							 							}}
							 						>
							 					<Text style={{ textAlign:'center', color:'#000000', fontSize: 14, fontFamily:'museo700-regular-webfont', paddingRight:10}}>{data.full_name.charAt(0).toUpperCase() + data.full_name.slice(1)}</Text>
							 					<Text style={{ textAlign:'center', color:'#000000', fontSize: 14, fontFamily:'museo700-regular-webfont', paddingRight:10}}>{data.contact_number.charAt(0).toUpperCase() + data.contact_number.slice(1)}</Text>

							 						</View>


							 					</View>
							 			</View>
							 		))*/}

							  <TouchableHighlight
							  style={styles.submit}
							  disabled={this.state.isWebServiceCall}
							  onPress={this.callAddCustomer}
							  underlayColor='#ff0000'>
								<Text style={styles.submitText}>{myConstClass.detail_retailer_btn}</Text>
				           </TouchableHighlight>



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
	paddingLeft:20,
	paddingRight:20,
  },


  submit:{
	 paddingTop:12,paddingBottom:12,paddingLeft:14,paddingRight:14,
    marginRight:10,
    marginLeft:10,
    marginTop:25,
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
  },

  bottle_size:{
			marginTop:5,

			width:200,
			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,
			padding:10,
			width : '100%',


		},

		quantity:{
			marginTop:5,

			width:200,
			marginLeft: 15,
			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,
			padding:10,
			width : '100%',
			alignSelf:'flex-end'

		},

		inp_message:{

			marginTop:10,
			height:120,
			backgroundColor:'#ffffff',
		    borderRadius:10,
			borderColor: '#d3d3d3',
			borderWidth:1,
			padding:10,
			width : '10%',
			textAlignVertical: 'top',
			width:'100%',
			 fontFamily:'museo300-regular-webfont'
		}
		,

		inp_message1:{

			marginTop:10,
			height:40,
			backgroundColor:'#ffffff',
		    borderRadius:10,
			borderColor: '#d3d3d3',
			borderWidth:1,

			width : '100%',

			fontSize:11,
			justifyContent:'center',
			 fontFamily:'museo300-regular-webfont',
			 paddingLeft:7,



		}

	});
