	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler, Picker  , AsyncStorage, ToastAndroid, Alert} from 'react-native';
import { StackActions, NavigationActions } from 'react-navigation';
import Loader from '../loader';
import {  Notifications } from 'expo';
import * as myConstClass from '../EnConstant';
import * as myAppConst from '../AppConstants';

	export default class UpdateOrderListingDispatchcf extends React.Component {

		static navigationOptions = {
		title: '',
		 header: null,
	  };


	   constructor(props) {
		    super(props);
		    this.state= { notification: 'Place Your Order',

			  prodcartarr:[],
			  buttonshow:false,
			  isLoading: false,
			 isWebServiceCall: false,
			          userId:'',
               user_role:'',
              alldata: {},
                details:[],totalW:'',
				orderHide:false
			}
			this.submit = this.submit.bind(this);
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);


			//this.delete = this.delete.bind(this);


	   }

		static navigationOptions = ({navigation, screenProps }) => ({
                  //drawerLockMode: 'locked-closed'
});

		//onSelectnew: this.onSelectnew,

		 edit(index) {

		//console.log(index);


		this.props.navigation.navigate("UpdatePlaceOrderDispatch", {
			name: "UpdatePlaceOrderDispatch",


			prodobject: this.state.details[index],
			position: index,
			totalW : this.state.totalW,
			onItemResend : this.onItemResend,

            });




		}


		onItemResend = object =>{



			//console.log(object);

			var arr = []
			this.state.details.map((data,key)=>{

				if(object.position == key){

					arr.push(object)
				}else{

					arr.push(data)
				}

			})
	this.setState({details: arr,totalW:object.total_w+ ' '+'kg'})
			
			this.setState({buttonshow:true})

			//console.log('final object', this.state.details);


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

			const { navigation } = this.props;


     this.focusListener = navigation.addListener("didFocus", () => {
       this._notificationSubscription = Notifications.addListener(this._handleNotification);
    });

			   var data = this.props.navigation.state.params.datanew;
				 var totalW = this.props.navigation.state.params.totalW;

			   this.setState ({alldata: data}, function(){


							    //console.log('userdata', data)
								 this.setState({details:data.details,totalW: totalW})

                            }.bind(this));

    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);

	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");

                            }.bind(this));


					  }).done();

	AsyncStorage.getItem(myAppConst.USER_ROLE).then((value) => {



						  this.setState ({user_role: value+""}, function(){
			                  //alert(this.state.full_code+"");

                            }.bind(this));


					  }).done();




}
getData(id){

	 let urllocal = 'https://mypledgeapp.com/orderdetail/'+id;

		// console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		console.log(responseJson.data.details);
		this.setState({details:responseJson.data.details})
		this.setState({buttonshow:true})

		})
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}




		navigatetoplaceCart(){

	   	this.props.navigation.navigate("UpdatePlaceOrderDispatch", {
			name: "UpdatePlaceOrderCf",


			prodobjectall: this.state.details,

			onItemResend1 : this.onItemResend1,

            });




  }


		onItemResend1 = object =>{


			AsyncStorage.getItem('updatecartarrdata').then((value) => {

						if(value != null){
						this.setState({buttonshow:true})


						//console.log(JSON.parse(value));

						var logarray = JSON.parse(value);



		              this.setState ({details: logarray}, function(){

							  this.setState({buttonshow:true})
							    //console.log('final object', this.state.details);

                            }.bind(this));






						}





					  }).done();

			//console.log('object',object);







		}

		submit() {





       this.setState({isLoading:true})
	   this.setState({isWebServiceCall:true})
	   let formData = new FormData();




 formData.append('user_id',  	  this.state.userId);
	    formData.append('order_id',  this.state.alldata.basicinfo.id);
	  formData.append('total_packs', this.state.details.length);
		 formData.append('products', JSON.stringify(this.state.details));


    return fetch('https://mypledgeapp.com/orderupdate',{
  method: 'POST',
  headers : {
'Accept': 'application/json',

 'Content-Type': 'multipart/form-data',
},
  body: formData,
  }).then((response) => response.json())
    .then((responseJson) => {
	  this.setState({isLoading:false})
	  this.setState({isWebServiceCall:false})
	  //console.log("response image", responseJson)

	    this.setState ({isWebServiceCall: false}, function(){
			                  //alert(this.state.full_code+"");


                            }.bind(this));
    if(responseJson.success == true){
			//alert(responseJson.message)
			 ToastAndroid.showWithGravity(
										  responseJson.message,
										  ToastAndroid.SHORT,
										  ToastAndroid.CENTER,
										);
										 this.changeroute();





		}else{

			alert(responseJson.success)
		}
  }).catch(err => {
    console.log(err)
	 this.setState({isLoading:false})
    alert(err);
	this.setState ({isWebServiceCall: false}, function(){
			                  //alert(this.state.full_code+"");


                            }.bind(this));

  }) ;



}


onSelect2 = data => {
                     //console.log('data cart', data)


					this.handleBackButtonClick();


  };



		handleBackButtonClick() {
			//this.props.navigation.state.params.onSelect1('dummy');
    this.props.navigation.goBack(null);

	//this.props.navigation.closeDrawer();


    return true;
}


		changeroute= ()=>{


									  if(this.state.user_role == 6 || this.state.user_role == 5 || this.state.user_role == 4){





														 const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'AddKaryanaStoreDispatchHistory',
								                                         params:{orderId:this.state.alldata.basicinfo.id,
																		 status:this.state.alldata.basicinfo.status,
																		 onSelect1: this.onSelect1,
																		 }})],
								});
								this.props.navigation.dispatch(resetAction)


						  }
						  else if(this.state.user_role == 7){



									const resetAction = StackActions.reset({
								  index: 0,
								   actions: [NavigationActions.navigate({ routeName: 'AddKaryanaStoreDispatchHistory',
								                                         params:{orderId:this.state.alldata.basicinfo.id,
																		 status:this.state.alldata.basicinfo.status,
																		 onSelect1: this.onSelect1,
																		 }})],
								});
								this.props.navigation.dispatch(resetAction);


						  }else if(this.state.user_role == 8){





														const resetAction = StackActions.reset({
								  index: 0,
								    actions: [NavigationActions.navigate({ routeName: 'AddKaryanaStoreDispatchHistory',
								                                         params:{orderId:this.state.alldata.basicinfo.id,
																		 status:this.state.alldata.basicinfo.status,
																		 onSelect1: this.onSelect1,
																		 }})],
								});
								this.props.navigation.dispatch(resetAction);


						  }



		}
			onSelect1 = data => {
                    // console.log('data cart', data)


					AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                               //this.getPendingOrdersnew();
                            }.bind(this));


					  }).done();




  };

deleteProduct(id){

	    return fetch('https://mypledgeapp.com/orderdelete?order_meta_id='+id,{
  method: 'GET',
  headers : {
   'Accept': 'application/json',
    'Content-Type': 'multipart/form-data',
},
  }).then((response) => response.json())
    .then((responseJson) => {
		console.log(responseJson.data.order_id);
		if(responseJson.success == true){
			this.getData(responseJson.data.order_id);
		}
		else{
			alert('Temprary Issue');
		}
		//this.getData(responseJson);
		//this.setState({orderHide:true});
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
									shadowRadius: 10,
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



								<Text style={{flex:8, fontFamily:'museo900-regular-webfont', textAlign:'center', justifyContent:'center' ,paddingRight:5,  paddingTop: 5, fontSize:18}}>{myConstClass.update_order_prod}</Text>


								<TouchableOpacity activeOpacity={.5}
								onPress= {this.navigatetoplaceCart.bind(this)}

								style={{flex:1,alignItems:'flex-start',}}>
									<Image
									  style = {{height:25, width:25, marginRight: 5, marginTop: 5,alignSelf:'center'}}
									 source={require('../../assets/add.png')}
								 />
								</TouchableOpacity>


						</View>



				</View>




				 <ScrollView contentContainerStyle={styles.contentContainer}>


					 {this.state.orderHide == false &&
                           <View>

						   {this.state.details.map((data, key) => (
								 <View key={key} style = {{flexDirection: 'row',
								 borderWidth:1,
								 borderRadius: 10,
								 borderColor: '#d3d3d3',
								 shadowColor: '#e3e3e3',
								 shadowOffset: { height: 3, width: 3 },
								 shadowOpacity: 0.75,
								 shadowRadius: 1,
								 marginTop:12
								 }}>
						    <View
									style = {{
										flexDirection: 'row',
										flex: 1,
										alignSelf: 'stretch',
										paddingTop: 10,
										paddingBottom: 10,
									}}
								  key={key}
								  >


								  <View
								style = {{flex:3 ,alignSelf:'center',   alignItems:'center',


								justifyContent:'center'
								}}
								>
								 <Image
										  style = {{height:80, width:40, alignSelf:'center'}}
										 source={{uri:data.product_image}}
									 />

								</View>


									 <View
								      style = {{flexDirection: 'column', flex:6,
                                      paddingLeft:7, paddingRight:3,

									  justifyContent:'center'

									  }}
								       >

									   <View
										  style = {{flexDirection: 'row',marginTop: 5 }}
										   >
										  <Text style={{ marginLeft: 3, color:'#d3d3d3', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,}}>Type</Text>

									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#000000', fontSize: 10,   fontFamily:'museo500-regular-webfont'}}>Bottle</Text>

										 </View>


										<View
										  style = {{flexDirection: 'row',marginTop: 5 }}
										   >
										  <Text style={{ marginLeft: 3, color:'#d3d3d3', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,}}>Brand</Text>

									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#000000', fontSize: 10,    fontFamily:'museo500-regular-webfont',flexWrap: 'wrap'}}>{data.brand_id}</Text>

										 </View>

										 <View
										  style = {{flexDirection: 'row',marginTop: 5 }}
										   >
										  <Text style={{ marginLeft: 3, color:'#d3d3d3', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,}}>Flavour</Text>

									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#000', fontSize: 10,   fontFamily:'museo500-regular-webfont' ,flexWrap: 'wrap'}}>{data.flavour_id},</Text>

										 <Text style={{ marginLeft: 5, textAlign:'left',color:'#000', fontSize: 10, fontFamily:'museo500-regular-webfont',flexWrap: 'wrap'}}>{data.size_id}</Text>
										 </View>



										<View
										  style = {{flexDirection: 'row',marginTop: 5 }}
										   >
										  <Text style={{ marginLeft: 3, color:'#d3d3d3', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,}}>Packs</Text>

									<Text style={{ marginLeft: 5, textAlign:'left',color:'#000', fontSize: 10,    fontFamily:'museo500-regular-webfont',flexWrap: 'wrap' }}>{data.quantity}</Text>


										 </View>

										 <View
										  style = {{flexDirection: 'row',marginTop: 5 }}
										   >

										  <Text style={{ marginLeft: 3, color:'#d3d3d3', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,}}>Comments</Text>
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#000', fontSize: 10,  fontFamily:'museo500-regular-webfont' ,flexWrap: 'wrap'}}>{data.additional_comments == ""?'N/A': data.additional_comments}</Text>

										 </View>







								</View>




								<View
								style = {{flex:1 ,flexDirection:'column',alignSelf:'center', marginRight:7, marginRight:7, alignItems:'center',

								 marginRight:20,


								}}
								>









								     <TouchableOpacity activeOpacity={.5} onPress= {this.edit.bind(this, key)} style={{flex:1,}}>
										 <Image
												  style = {{height:40, width:35, alignSelf:'center', marginTop:10}}
												 source={require('../../assets/edit_order.png')}
											 />
									  </TouchableOpacity>

									   <TouchableOpacity activeOpacity={.5} onPress={() => this.deleteProduct(data.order_meta_id)} style={{flex:1,}}>
										 <Image
												  style = {{height:35, width:35, alignSelf:'center', marginBottom:10}}
												 source={require('../../assets/new_del.png')}
											 />
									  </TouchableOpacity>


								</View>



						    </View>

							</View>
						  ))}
						  </View>
					 }
					 {this.state.orderHide == true &&
					 <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
					 <Text style={{textAlign:'center',fontSize:16,fontWeight:'400'}}>No Record Found</Text>
					 </View>

					 }


                         </ScrollView>
												 <View

												 style= {{width:'100%',  alignItems:'center'}}
												 >
													<Text style={{textAlign:'center',color:'#333333',fontSize:18,marginBottom:7}}>Weight : {this.state.totalW} </Text>
													</View>


						  {this.state.buttonshow &&

						  <View

						  style= {{width:'100%',  alignItems:'center'}}
						  >

							 <TouchableHighlight
							 disabled={this.state.isWebServiceCall}
							  style={styles.submit}
							  onPress={this.submit}
							  underlayColor='#ff0000'>
								<Text style={styles.submitText}>{myConstClass.update_order_prod}</Text>
				           </TouchableHighlight>

						   </View>
				}



		  </View>
		);
	  }
	}

	const styles = StyleSheet.create({
	  container: {
		flex: 1,
		flexDirection:'column',
		backgroundColor: '#fff',
		paddingBottom:20,

	  },

	   contentContainer: {
			 marginLeft:20,
	 		marginRight:20,
	 		marginTop:12
  },


  submit:{
	 height:45,
	 width:130,
    marginRight:10,
    marginLeft:10,
    marginTop:20,

    backgroundColor:'#ba2123',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#ba2123',
	shadowColor: '#e3e3e3',
	shadowOffset: { height: 3, width: 3 },
	shadowOpacity: 0.5,
	shadowRadius: 1,
	elevation: 3,
	alignSelf:'center',
	marginBottom:20


  },
  submitText:{
      color:'#fff',
      textAlign:'center',
	  fontSize:16,
	  fontFamily:'museo700-regular-webfont'
  },

  select_prod_ui:{
	        flexDirection:'column',
			marginTop:10,

			backgroundColor:'#ffffff',
		    borderRadius:10,
			borderColor: '#d3d3d3',
			borderWidth:1,
			padding:10,
			width : '100%',
			textAlignVertical: 'top',
			shadowColor: '#d7d7d7',
			shadowOffset: { height: 3, width: 3 },
			shadowOpacity: 0.5,
			shadowRadius: 1,
		    elevation: 2,

		},

		choose_flavor_ui:{
			flexDirection:'row',
			marginTop:10,

			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,
			padding:10,
			width : '100%',


		},


		inp_message:{

			marginTop:10,
			height:120,
			backgroundColor:'#ffffff',
		    borderRadius:10,
			borderColor: '#d3d3d3',
			borderWidth:1,
			padding:10,
			width : '100%',
			textAlignVertical: 'top',
			 fontFamily:'museo300-regular-webfont'

		}
		,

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

		 submit:{
	 height:45,
	 width:160,
    marginRight:10,
    marginLeft:10,

    paddingTop:10,
    paddingBottom:10,
    backgroundColor:'#ba2123',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#ba2123',
	shadowColor: '#e3e3e3',
	shadowOffset: { height: 3, width: 3 },
	shadowOpacity: 0.5,
	shadowRadius: 1,
	elevation: 3,


  },
  submitText:{
      color:'#fff',
      textAlign:'center',
	  fontSize:15,
	  fontFamily:'museo700-regular-webfont'
  },

	});
