	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView , BackHandler,AsyncStorage, ToastAndroid, Picker,DatePickerAndroid, Alert,} from 'react-native';
import * as myConstClass from '../EnConstant';
import Loader from '../loader';
// import Moment from 'moment';
import * as myAppConst from '../AppConstants';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {  Notifications } from 'expo';
	export default class AddKaryanaStore extends React.Component {

		static navigationOptions = {
		title: '',
		 header: null,
	  };


	   constructor(props) {
		    super(props);
		    this.state= {
			loginenable: false,
			  userId:'',
			  orderIdUser:'',
			  flavour_message:'',
			  comments:'',
			  language:'',
			  isLoading:false,
			  productData:[],
			  basicdata:'',
			  storename:'',
			  vlaueitm:'0',
			  valueList:[],
			  vehiclenumber:'',
			  drivernumber:'',
			  intransientdisplay:false,
			  created_user_details :'',
			disptacheddetails:'',notify:'',
			alldata:'',
			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.dispatch = this.dispatch.bind(this);
			this.navigateToArchive = this.navigateToArchive.bind(this)
			this.getStoreData = this.getStoreData.bind(this)
			this.reset = this.reset.bind(this)
			this.editorder = this.editorder.bind(this)



	   }

		static navigationOptions = ({ navigation, screenProps }) => ({
                  //drawerLockMode: 'locked-closed'
});



		_handleNotification = (notification) => {


	try{

		//console.log('data android home', notification)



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

    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
	 const { navigation } = this.props;

     this.focusListener = navigation.addListener("didFocus", () => {
       this._notificationSubscription = Notifications.addListener(this._handleNotification);
    });

	  var arr = [{'id':0, 'value':'pending '}, {'id':1, 'value':'In process'},

	 {'id':2, 'value':'Disptach'},{'id':3, 'value':'Hold'},{'id':4, 'value':'delivered'},{'id':5, 'value':'Cancelled'}];

	  this.setState({valueList:arr})


	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {


						   var orderId = this.props.navigation.state.params.orderId;
						    var store = this.props.navigation.state.params.storename;
							var notify = this.props.navigation.state.params.notify;

						  this.setState ({userId: value+""}, function(){
			                  this.setState({storename: store,notify:notify})



                            }.bind(this));

							this.setState ({orderIdUser: orderId}, function(){





							 this.getStoreData();
                            }.bind(this));


					  }).done();
}

editorder(){
		 this.props.navigation.navigate("UpdateOrderListingCf", {
			name: "UpdateOrder",
			onSelectnew: this.onSelectnew,

			datanew: this.state.alldata,

            });




				/*  this.props.navigation.navigate("UpdateOrder", {
			name: "UpdateOrder",
			onSelectnew: this.onSelectnew,

			datanew: this.state.alldata,

            }); */


		}


		onSelectnew = ()=>{

			this.getStoreData();
		}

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


dispatch() {
 if(this.state.vlaueitm == '-6' ){

		 alert('Please select value');
		 return;
	 }


	if(this.state.vlaueitm == '2'){



	 if(this.state.vehiclenumber == '' || this.state.vehiclenumber == null ){

		alert('Please input vehicle number');
		 return;
	 }


	   if(this.state.drivernumber == '' || this.state.drivernumber == null ){

		alert('Please input driver number');
		 return;
	 }

	 if(this.state.comments == '' ){

		 alert('Please input comments');
		 return;
	 }

	}else {

		this.setState({comments:''})
		this.setState({drivernumber:''})
		this.setState({vehiclenumber:''})


	}








	 this.setState({isLoading:true})
	 let formData = new FormData();


	  this.setState({loginenable:true})

	 formData.append('order_id',  this.state.orderIdUser);
	  formData.append('status', this.state.vlaueitm);
	   formData.append('vehicle_number', this.state.vehiclenumber);
	    formData.append('driver_number',this.state.drivernumber);
		 formData.append('additional_comments', this.state.comments);

   return fetch('https://mypledgeapp.com/orderdispatch',{
  method: 'POST',
  headers : {
'Accept': 'application/json',

 'Content-Type': 'multipart/form-data',
},
  body: formData,
  }).then((response) => response.json())
    .then((responseJson) => {
	   this.setState({isLoading:false})
    if(responseJson.success == true){


			ToastAndroid.showWithGravity(
								  responseJson.message,
								  ToastAndroid.SHORT,
								  ToastAndroid.CENTER,
								);

			this.setState({loginenable:false})

		}else{

			alert(responseJson.message);
			 this.setState({loginenable:false})
		}
		 this.reset();

  }).catch(err => {
    console.log(err)
	 this.setState({isLoading:false})
    alert(err);
	 this.setState({loginenable:false})
  }) ;




}



reset(){
	  var arr = [{'id':0, 'value':'pending '}, {'id':1, 'value':'In process'},

	 {'id':2, 'value':'Disptach'},{'id':3, 'value':'Hold'},{'id':4, 'value':'delivered'},{'id':5, 'value':'Cancelled'}];

	  this.setState({valueList:arr})


	  this.setState({comments:''})
		this.setState({drivernumber:''})
		this.setState({vehiclenumber:''})

		this.setState({vlaueitm:-6})


	if(this.state.intransientdisplay){
	this.textInputmsg.clear()
	this.textInputdrv.clear()
	this.textInputvhl.clear()
	}


	 this.setState({intransientdisplay: false})

}

  getStoreData(){


	  this.setState({isLoading:true})
	 let urllocal = 'https://mypledgeapp.com/orderdetail/'+this.state.orderIdUser;

		 //console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		if(responseJson.success == 1){

                //  console.log('fsddg.............',responseJson.data);
			              if(responseJson.data.details.length > 0){

							   this.setState ({alldata: responseJson.data}, function(){


							                //console.log('data all',responseJson.data)




                                  }.bind(this));

			              this.setState ({basicdata: responseJson.data.basicinfo}, function(){


							               // console.log(responseJson.data.basicinfo)

							            // Moment.locale('en');
										var dt =  responseJson.data.basicinfo.created_at;


                                  }.bind(this));

			               this.setState ({productData: responseJson.data.details}, function(){


                                  }.bind(this));



								  this.setState ({created_user_details: responseJson.data.assigned_user_details}, function(){


							                console.log('date',responseJson.data.assigned_user_details)




                                  }.bind(this));

								  this.setState ({disptacheddetails: responseJson.data.dispatched}, function(){


							               // console.log('date',responseJson.data.dispatched)


                                  }.bind(this));


						  }else{
							  alert(responseJson.message)
						  }



		}else{


			alert('User is not Authorised')
		}
      //console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });


  }





pickerChangeState(value,index){


	  this.state.valueList.map( (v,i)=>{




      if( index == i ){
	     // console.log('getDistrict call')

           //console.log("loc name",v.id)

		   if(v.id == 2){

			   this.setState({intransientdisplay: true})

		   }else{
			   this.setState({intransientdisplay: false})
		   }

		   this.setState({vlaueitm: v.id}, function(){
			}.bind(this));



  }

 })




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



								<Text style={{flex:9, textAlign:'center', color:'#000000', fontSize: 18, paddingRight:30,fontFamily:'museo900-regular-webfont',  paddingTop: 5}}>{myConstClass.order_details}</Text>


								{ (this.state.productData.length)>0 && this.state.basicdata.status != 4 && this.state.notify != 1 &&

								<TouchableOpacity activeOpacity={.5} onPress={this.editorder} style={{flex:1,alignItems:'flex-start', marginBottom:3, marginRight: 5,}}>
									<Image
									  style = {{height:40, width:40,   alignSelf:'center'}}
									 source={require('../../assets/edit_order.png')}
								 />

								</TouchableOpacity>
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
									 source={{uri:this.state.created_user_details.img}}
								 />

							 </View>






	  <Text style={{ color:'#000', fontSize: 15, fontFamily:'museo700-regular-webfont', textAlign:'center' ,height:25,marginTop:10 ,paddingRight:5}}>{this.state.created_user_details.name}</Text>


							          <View
										  style = {{flexDirection: 'row', alignItems:'center', justifyContent:'center', marginTop:10 }}
										   >
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 13, fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.Ordered_On}</Text>

									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#FAB003', fontSize: 13,  height:25, marginTop: 8,fontFamily:'museo500-regular-webfont'}}>
											{/* { Moment(this.state.basicdata.created_at).format('DD-MM-YYYY')} */}
											</Text>

									  </View>

										<View
										  style = {{flexDirection: 'row', alignItems:'center', justifyContent:'center', marginTop:5,  }}
										   >
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 15, fontFamily:'museo900-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.Order_Details}</Text>


										 </View>


							          <View
										  style = {{flexDirection: 'row', marginTop:10, paddingLeft:7, flex:1 }}
										   >

										   <View
										   style= {{flex:2.5,

											alignItems:'center'
										   }}
										   >
										   <Text style={{color:'#000', fontSize: 12, fontFamily:'museo700-regular-webfont' ,marginTop:7, }}>{myConstClass.prod_type}</Text>
										   </View>

											 <View
											style= {{flex:2.5,

										 alignItems:'center'
											}}
											>

											<Text style={{ flex:3, textAlign:'left',color:'#000', fontSize: 12, fontFamily:'museo700-regular-webfont', marginTop: 8, }}>{myConstClass.prod_brand}</Text>

										</View>

										<View
										 style= {{flex:2.5,

										 alignItems:'center'
										 }}
										 >

									 <Text style={{flex:3 , textAlign:'left',color:'#000', fontSize: 12, fontFamily:'museo700-regular-webfont', marginTop: 8, }}>{myConstClass.flavour_detail}</Text>
									 </View>


										   <View
										   style= {{flex:2.5,

											alignItems:'center'
										   }}
										   >

									     <Text style={{ flex:3, textAlign:'left',color:'#000', fontSize: 12, fontFamily:'museo700-regular-webfont', marginTop: 8, }}>{myConstClass.prod_size}</Text>

										 </View>

										  <View
										   style= {{flex:2.5,

											 alignItems:'center'
										   }}
										   >

										 <Text style={{flex:3 , textAlign:'left',color:'#000', fontSize: 12, fontFamily:'museo700-regular-webfont', marginTop: 8, }}>{myConstClass.quantity}</Text>
										 </View>
									 </View>

									<View
									style= {{width:'100%', height:1, backgroundColor:'#BA2123', marginTop:3}}
									>

									</View>



									{this.state.productData.map((data, key) => (

									<View
									style = {{flexDirection:'column', marginTop:10, paddingLeft: 10}}
									key= {key}
									>
									 <View
										  style = {{flexDirection: 'row', flex:1,  }}
										   >


										    <View
										   style= {{flex:2.5,

											alignItems:'center',


										   }}
										   >

										  <Text style={{flex:1, color:'#FAB003', fontFamily:'museo500-regular-webfont',fontSize: 12 ,marginTop:7, textAlign:'center'}}>{data.product_id} </Text>

									      </View>

												<View
										   style= {{flex:2.5,

											alignItems:'center',


										   }}
										   >

										  <Text style={{flex:1, color:'#FAB003', fontFamily:'museo500-regular-webfont',fontSize: 12 ,marginTop:7, textAlign:'center'}}>{data.brand_id} </Text>

									      </View>

												<View
 										   style= {{flex:2.5,

 											alignItems:'center',

 										   }}
 										   >

 									     <Text style={{flex:1,  fontFamily:'museo500-regular-webfont',textAlign:'left',color:'#FAB003', fontSize: 12,  marginTop: 8}}>{data.flavour_id}</Text>
 										 </View>


										    <View
										   style= {{flex:2.5,

											alignItems:'center',

										   }}
										   >

									     <Text style={{flex:1,  fontFamily:'museo500-regular-webfont',textAlign:'left',color:'#FAB003', fontSize: 12,  marginTop: 8}}>{data.size_id}</Text>
										 </View>

										    <View
										   style= {{flex:2.5,

											alignItems:'center',

										   }}
										   >

										 <Text style={{flex:1, marginLeft: 3,  fontFamily:'museo500-regular-webfont',textAlign:'left',color:'#FAB003', fontSize: 12, marginTop: 8}}>{data.quantity}</Text>

										 </View>

									 </View>

									{data.additional_comments != ""  &&
									<View
									style= {{width:'100%', marginTop:12}}
									>

									<Text style={{marginLeft: 3,  fontFamily:'museo500-regular-webfont',textAlign:'center',color:'#000000', fontSize: 13}}>Note: {(data.additional_comments== "" || data.additional_comments== " ")? "":data.additional_comments }</Text>

									    </View>
									}


									<View
									style= {{width:'100%', height:1, backgroundColor:'#BA2123', marginTop:3}}
									>

									    </View>
								  </View>

									 ))}






									 <View
										  style = {{flexDirection: 'row', flex:1, marginTop:10, paddingLeft: 10 }}
										   >







										    <View
										   style= {{flex:3,

											alignItems:'center',

										   }}
										   >

										 <Text style={{flex:1, marginLeft: 3,  fontFamily:'museo700-regular-webfont',textAlign:'left',color:'#000000', fontSize: 15,  height:25, marginTop: 8}}>Order Total={this.state.basicdata.total_quantity}</Text>

										  <Text style={{flex:1, marginLeft: 3,  fontFamily:'museo700-regular-webfont',textAlign:'left',color:'#000000', fontSize: 15,  height:25, marginTop: 8}}>Total Weight={this.state.basicdata.total_weight}</Text>

										 </View>

									 </View>


									{ this.state.disptacheddetails.status == 2 &&
									 <View
										  style = {{flexDirection: 'row', flex:1, marginTop:10, paddingLeft: 10 }}
										   >







										    <View
										   style= {{flex:3,

											alignItems:'center',

										   }}
										   >

										   <Text style={{flex:1, marginLeft: 3,  fontFamily:'museo500-regular-webfont',textAlign:'left',color:'#000', fontSize: 15,  height:25}}>Vehicle Number</Text>

										  <Text style={{flex:1, marginLeft: 3,  fontFamily:'museo500-regular-webfont',textAlign:'left',color:'#FAB003', fontSize: 15,  height:25, marginTop: 5}}>{this.state.disptacheddetails.vehicle_number}</Text>

										 </View>


										  <View
										   style= {{flex:3,

											alignItems:'center',

										   }}
										   >
										   <Text style={{flex:1, marginLeft: 3,  fontFamily:'museo500-regular-webfont',textAlign:'left',color:'#000', fontSize: 15,  height:25, }}>Driver Number</Text>
										  <Text style={{flex:1, marginLeft: 3,  fontFamily:'museo500-regular-webfont',textAlign:'left',color:'#FAB003', fontSize: 13,  height:25, marginTop: 5}}>{this.state.disptacheddetails.driver_number}</Text>

										 </View>

									 </View>
									}

									 { this.state.disptacheddetails.status == 2 && this.state.disptacheddetails.additional_comments !== null &&
									 <View
										  style = {{flexDirection: 'row', flex:1, marginTop:5, paddingLeft: 10 }}
										   >



										    <View
										   style= {{flex:3,

											alignItems:'center',

										   }}
										   >
										    <Text style={{flex:1, marginLeft: 3,  fontFamily:'museo500-regular-webfont',textAlign:'left',color:'#000', fontSize: 15,  height:25}}>Comments</Text>
										  <Text style={{flex:1, marginLeft: 3,  fontFamily:'museo500-regular-webfont',textAlign:'left',color:'#a8a8a8', fontSize: 13,  height:25, marginTop: 5}}>{this.state.disptacheddetails.additional_comments}</Text>

										 </View>




									 </View>
									 }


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

  contentContainer1: {
    paddingVertical: 10,
	paddingLeft:20,
	paddingRight:20,
  },


  submit:{
	 height:45,
	 width:150,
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
