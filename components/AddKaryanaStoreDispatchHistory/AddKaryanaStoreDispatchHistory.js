	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView , BackHandler,AsyncStorage, ToastAndroid, Picker,DatePickerAndroid, Alert,KeyboardAvoidingView} from 'react-native';
import * as myConstClass from '../EnConstant';
import Loader from '../loader';
// import Moment from 'moment';
import * as myAppConst from '../AppConstants';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {  Notifications } from 'expo';
	export default class AddKaryanaStoreDispatchHistory extends React.Component {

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
			disptacheddetails:'',
			alldata:'',
			vlaueitmfromother:''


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



		editorder(){





				 this.props.navigation.navigate("UpdateOrderListingDispatchcf", {
			name: "UpdateOrderListingDispatchcf",
			onSelectnew: this.onSelectnew,

			datanew: this.state.alldata,
			totalW : this.state.basicdata.total_weight

            });


		}


		onSelectnew = ()=>{

			this.getStoreData();
		}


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
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);

	const { navigation } = this.props;

     this.focusListener = navigation.addListener("didFocus", () => {
       this._notificationSubscription = Notifications.addListener(this._handleNotification);
    });

	  var arr = [{'id':0, 'value':'Pending '}, {'id':4, 'value':'Delivered'},{'id':5, 'value':'Archive'}];

	  this.setState({valueList:arr})


	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {


						   var orderId = this.props.navigation.state.params.orderId;
						    var store = this.props.navigation.state.params.storename;

						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");

							           this.setState({storename: store})



                            }.bind(this));




							this.setState ({orderIdUser: orderId}, function(){
			                  //alert(this.state.full_code+"");




							 this.getStoreData();
                            }.bind(this));


					  }).done();
}
componentWillReceiveProps(nextProps){
							   var orderId = nextProps.navigation.state.params.orderId;
								 this.setState ({orderIdUser: orderId}, function(){
			                  this.getStoreData();
                            }.bind(this));

}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}
		async componentDidMount(){
			var stat = this.props.navigation.state.params.status;
			  if(stat == undefined || stat == null || stat == '')
			  {
				    var stats = await AsyncStorage.getItem('status');

			  }
			  else{
				var stats = this.props.navigation.state.params.status;
			  }


			this.setState ({vlaueitm: stats}, function(){
			                  //alert(this.state.full_code+"");

							          //console.log('status of item', this.state.vlaueitm)


                            }.bind(this));

							this.setState ({vlaueitmfromother: stats}, function(){
			                  //alert(this.state.full_code+"");

							          //console.log('status of item', this.state.vlaueitmfromother)


                            }.bind(this));




		}

		handleBackButtonClick() {
	//this.props.navigation.state.params.onSelect1('data')
    this.props.navigation.navigate('DispatchHistory');
   // return true;
}

navigateToArchive(){
	this.props.navigation.navigate('ArchiveOrder')
}


dispatch() {


	 //console.log('value', this.state.vlaueitm)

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

			this.handleBackButtonClick();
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
	  var arr = [{'id':0, 'value':'Pending '}, {'id':1, 'value':'In process'},

	 {'id':2, 'value':'Disptach'},{'id':3, 'value':'Hold'},{'id':4, 'value':'Delivered'},{'id':5, 'value':'Cancelled'}];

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

		// console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		if(responseJson.success == 1){


			              if(responseJson.data.details.length > 0){



							  this.setState ({alldata: responseJson.data}, function(){


							                console.log('data all of order--',responseJson.data)




                                  }.bind(this));

			              this.setState ({basicdata: responseJson.data.basicinfo}, function(){


							                //console.log('date',responseJson.data.basicinfo.created_at)

							            // Moment.locale('en');
										var dt =  responseJson.data.basicinfo.created_at;
										//console.log(Moment(dt).format('DD-MM-YYYY'))


                                  }.bind(this));

								  this.setState ({created_user_details: responseJson.data.created_user_details}, function(){


							                //console.log('date',responseJson.data.created_user_details)




                                  }.bind(this));

								  this.setState ({disptacheddetails: responseJson.data.dispatched}, function(){


							               // console.log('date',responseJson.data.dispatched)
							                this.setState({drivernumber:responseJson.data.dispatched.driver_number})
											 this.setState({vehiclenumber:responseJson.data.dispatched.vehicle_number})
											  this.setState({comments:responseJson.data.dispatched.additional_comments})


							                if(responseJson.data.dispatched.status == 2){
												this.setState({intransientdisplay: true})
											}

                                  }.bind(this));





			               this.setState ({productData: responseJson.data.details}, function(){




                                  }.bind(this));

						  }else{
							  alert(responseJson.message)
						  }



		}else{


			alert('User is not Authorised')
		}
     // console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });


  }





pickerChangeState(value,index){


	  this.state.valueList.map( (v,i)=>{




      if( index == i ){
	    //  console.log('getDistrict call')

        //   console.log("loc name",v.id)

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



								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18, paddingRight:20,fontFamily:'museo900-regular-webfont',  paddingTop: 5}}>{myConstClass.order_details}</Text>


								{(this.state.vlaueitmfromother == '0' || this.state.vlaueitmfromother == '1' || this.state.vlaueitmfromother == '3' || this.state.vlaueitmfromother == '5'   ) && (this.state.productData.length)>0 &&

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


	  <Text style={{ color:'#000', fontSize: 15, fontFamily:'museo700-regular-webfont', textAlign:'center' ,marginTop:7 ,paddingRight:5}}>{this.state.created_user_details.name}</Text>

							          <View
										  style = {{flexDirection: 'row', alignItems:'center', justifyContent:'center', marginTop:10 }}
										   >
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 13, fontFamily:'museo700-regular-webfont' ,marginTop:7}}>{myConstClass.Ordered_On}</Text>

									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#FAB003', fontSize: 13,  marginTop: 8,fontFamily:'museo500-regular-webfont'}}>
											{/* { Moment(this.state.basicdata.created_at).format('DD-MM-YYYY')} */}
											</Text>

									  </View>

										<View
										  style = {{flexDirection: 'row', alignItems:'center', justifyContent:'center', marginTop:5,  }}
										   >
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 15, fontFamily:'museo900-regular-webfont' ,marginTop:7}}>{myConstClass.Order_Details}</Text>


										 </View>


							          <View
										  style = {{flexDirection: 'row', marginTop:10, paddingLeft:7, flex:1  }}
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
									style= {{width:'100%', height:1, backgroundColor:'#BA2123', marginTop:5}}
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

										     <Text style={{flex:1,  fontFamily:'museo500-regular-webfont',textAlign:'left',color:'#FAB003', fontSize: 12, marginTop: 8}}>{data.flavour_id}</Text>
											 </View>


										    <View
										   style= {{flex:2.5,

											alignItems:'center',

										   }}
										   >

									     <Text style={{flex:1,  fontFamily:'museo500-regular-webfont',textAlign:'left',color:'#FAB003', fontSize: 12, marginTop: 8}}>{data.size_id}</Text>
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
									style= {{width:'100%', marginTop:8}}
									>

									<Text style={{marginLeft: 3,  fontFamily:'museo500-regular-webfont',textAlign:'center',color:'#000000', fontSize: 12}}>Note: {(data.additional_comments== "" || data.additional_comments== " ")? "":data.additional_comments }</Text>

									    </View>
									}

									<View
									style= {{width:'100%', height:1, backgroundColor:'#BA2123', marginTop:15}}
									>

									    </View>
								  </View>

									 ))}


									 <View
										  style = {{flexDirection: 'row', flex:1, paddingLeft: 10 }}
										   >


										    <View
										   style= {{flex:3,

											alignItems:'center',

										   }}
										   >

										 <Text style={{flex:1, marginLeft: 3,  fontFamily:'museo700-regular-webfont',textAlign:'left',color:'#000000', fontSize: 15, marginTop: 8}}>Order Total={this.state.basicdata.total_quantity}</Text>

										  <Text style={{flex:1, marginLeft: 3,  fontFamily:'museo700-regular-webfont',textAlign:'left',color:'#000000', fontSize: 15, marginTop: 8}}>Total Weight={this.state.basicdata.total_weight}</Text>

										 </View>

									 </View>



									 { this.state.vlaueitmfromother  == '4' &&

									  <Text style={{ color: '#000000',fontSize: 15, fontFamily:'museo700-regular-webfont', marginTop:7 ,marginLeft:10, width: '100%' ,textAlign:'center',}}>Delivered</Text>

									 }


									 { this.state.vlaueitmfromother  != '4' &&
									<View
											   style={{flex: 4,flexDirection:'column', height:50, marginTop:5}}
											   >
									             <View
													  style ={{flexDirection:'row', }}
													  >
												   <Text style={{ color: '#000000',fontSize: 13, fontFamily:'museo700-regular-webfont', marginLeft:10}}>{myConstClass.my_select}</Text>

												 </View>



													<View
													  style={styles.bottle_size}
													  >


														<Picker
																	  selectedValue={this.state.vlaueitm}
																	  style={{height:34, width: '100%' }}


																	  onValueChange={(itemValue, itemIndex) => this.pickerChangeState(itemValue,itemIndex)}

																	  >
																	  {

																		  this.state.valueList.map( (v, i)=>{
																		   return <Picker.Item label={v.value} value={v.id} key={i} />
																		  })

																		 }

																	</Picker>
													 </View>


										  </View>
										  }


										  { this.state.intransientdisplay &&

										   <View
											  style={{flexDirection:'row', height:50, marginTop: 20}}
											  >

							          <View
							           style={{flex: 4,flexDirection:'column', height:50}}
							           >

							               <Text style={{ color: '#000000',fontSize: 13,  fontFamily:'museo700-regular-webfont', marginLeft:10}}>{myConstClass.vehicle_number}</Text>
											  <View

											  >

							                      <TextInput
												  ref={input => { this.textInputvhl = input }}
												  style={styles.inp_message1}
												  placeholder={myConstClass.vehicle_number_placeholder}
												  onChangeText={(vehiclenumber) => this.setState({vehiclenumber})}
												  value = {this.state.vehiclenumber}
												  />

							                 </View>

										</View>

										   <View
										   style= {{flex:1, height:50}}
										   ></View>


										     <View
							                        style={{flex: 4,flexDirection:'column', height:50, marginLeft:10}}
							                   >

												   <Text style={{ color: '#000000',fontSize: 13,  fontFamily:'museo700-regular-webfont'}}>{myConstClass.driver_number}</Text>
													  <View

													  >

									                        <TextInput
															 ref={input => { this.textInputdrv = input }}
												  style={styles.inp_message1}
												  placeholder={myConstClass.driver_number_placeholder}
												  onChangeText={(drivernumber) => this.setState({drivernumber})}
												    value = {this.state.drivernumber}
												  />


							                        </View>
											 </View>

							         </View>

								   }


								   <KeyboardAvoidingView behavior="padding" enabled>
								   { this.state.intransientdisplay &&
								    <View >
								  <View style={{ flexDirection:'row', marginTop: 20, marginLeft:12, }}>

					                <Text style={{ color: '#000000',fontSize: 13,  fontFamily:'museo700-regular-webfont' }}>{myConstClass.additional_comments}</Text>


					             </View>


									 <TextInput
									 ref={input => { this.textInputmsg = input }}
									  style={styles.inp_message}
									  placeholder={myConstClass.additional_comments_placeholder}
									  onChangeText={(comments) => this.setState({comments})}
									  value = {this.state.comments}

									  />

								   </View>

								  }
								 { this.state.vlaueitmfromother  != '4' &&
								  <TouchableHighlight
								   disabled={this.state.loginenable}
								  style={styles.submit}
								  onPress={this.dispatch}
								  underlayColor='#ff0000'>
									<Text style={styles.submitText}>{myConstClass.update_order}</Text>
									</TouchableHighlight>
								 }


									</KeyboardAvoidingView>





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
	 paddingLeft:12,paddingRight:12,paddingTop:7,paddingBottom:7,
    marginRight:10,
    marginLeft:10,
    marginTop:40,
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
	marginBottom:20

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
