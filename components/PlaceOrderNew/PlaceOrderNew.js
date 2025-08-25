	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler, Picker  , AsyncStorage, ToastAndroid, Alert} from 'react-native';
import { NavigationActions } from "react-navigation";
import Loader from '../loader';
import {  Notifications } from 'expo';
import * as myConstClass from '../EnConstant';
import * as myAppConst from '../AppConstants';
export default class PlaceOrderNew extends React.Component {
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
              total_weight : ''
			}
			this.submit = this.submit.bind(this);
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.navigatetoplaceorder = this.navigatetoplaceorder.bind(this);
			//this.delete = this.delete.bind(this);


	   }

		static navigationOptions = ({ navigation, screenProps }) => ({
                  //drawerLockMode: 'locked-closed'
});



		 delete(index) {

		console.log(index);

		Alert.alert(
  'Delete',
  'Are you sure you want to delete?',
  [


     {text: 'Cancel', onPress: () =>  '',style: 'cancel'},
    {text: 'Ok', onPress: () =>{


		var array = [...this.state.prodcartarr]; // make a separate copy of the array

				  if (index !== -1) {
					array.splice(index, 1);



					this.setState ({prodcartarr:  array}, function(){
			         AsyncStorage.setItem(myAppConst.USER_CART_DATE, JSON.stringify(this.state.prodcartarr));
							 if(this.state.prodcartarr.length == 0) {
								 this.setState({buttonshow:false})
							 }
							var weight =0;
							this.state.prodcartarr.map((data, key)=>{
							     	weight = weight+data.finalweight
							})
							this.setState({total_weight:weight})

			            }.bind(this));
				  }

	}},
  ],
  { cancelable: true }
  )


		}


		editorder(index){



		      var object = this.state.prodcartarr[index]

			this.props.navigation.state.params.onSelect1(object);
              this.props.navigation.goBack(null);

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
			 const { navigation } = this.props;


     this.focusListener = navigation.addListener("didFocus", () => {
       this._notificationSubscription = Notifications.addListener(this._handleNotification);
    });

    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);

	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");

                            }.bind(this));


					  }).done();


	 AsyncStorage.getItem(myAppConst.USER_CART_DATE).then((value) => {
		// alert(value);
						if(value != null){
						this.setState({buttonshow:true})
						console.log(JSON.parse(value));

						var logarray = JSON.parse(value);

						console.log('Productordernew', logarray);

						  this.setState ({prodcartarr:  logarray}, function(){

							  console.log('Productordernew length of array===', this.state.prodcartarr);

                            }.bind(this));

							var weight =0;

							logarray.map((data, key)=>{

							     	weight = weight+data.finalweight


							})


							this.setState({total_weight:weight})

						}





					  }).done();


	// AsyncStorage.removeItem(myAppConst.USER_CART_DATE)
}

async componentWillReceiveProps(nextProps) {
			 const { navigation } = this.props;


     this.focusListener = navigation.addListener("didFocus", () => {
       this._notificationSubscription = Notifications.addListener(this._handleNotification);
    });

    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);

	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");

                            }.bind(this));


					  }).done();


	 AsyncStorage.getItem(myAppConst.USER_CART_DATE).then((value) => {
		// alert(value);
						if(value != null){
						this.setState({buttonshow:true})
						console.log(JSON.parse(value));

						var logarray = JSON.parse(value);

						console.log('Productordernew', logarray);

						  this.setState ({prodcartarr:  logarray}, function(){

							  console.log('Productordernew length of array===', this.state.prodcartarr);

                            }.bind(this));

							var weight =0;

							logarray.map((data, key)=>{

							     	weight = weight+data.finalweight


							})


							this.setState({total_weight:weight})

						}





					  }).done();


	// AsyncStorage.removeItem(myAppConst.USER_CART_DATE)
}


componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}




		navigatetoplaceorder(){

			//this.props.navigation.navigate('PlaceOrder')
			this.handleBackButtonClick();


		}



		onSelect = data => {
                     console.log('data cart', data)


					 AsyncStorage.getItem(myAppConst.USER_CART_DATE).then((value) => {

						if(value != null){

							this.setState({buttonshow:true})

						console.log(JSON.parse(value));

						var logarray = JSON.parse(value);

						console.log('Productordernew', logarray);

						  this.setState ({prodcartarr:  logarray}, function(){

							  console.log('Productordernew length of array===', this.state.prodcartarr);

                            }.bind(this));
						}


					  }).done();


					 /* this.setState ({prodcartarr: data}, function(){

							  console.log('cart array', this.state.prodcartarr)



                            }.bind(this)); */


  };


		submitbnew = ()=>{

			this.submit();


			/* AsyncStorage.getItem(myAppConst.USER_CART_DATE).then((value) => {

						if(value != null){
						this.setState({buttonshow:true})
						console.log(JSON.parse(value));

						var logarray = JSON.parse(value);

						                        this.props.navigation.navigate("Placeorderverification", {
										  name: "OrderHistory",
											onSelect3: this.onSelect3,
											coming_from:'distributornew',
											orderdata:logarray,
										  });



						}


					  }).done();  */






		}

		onSelect3 = (value)=>{

			if(value == 'dummy'){
			this.submit();
			}else{
				//this.submit();
				alert('To place order please enter otp.')
			}

		}




		submit() {





       this.setState({isLoading:true})
	   this.setState({isWebServiceCall:true})
	   let formData = new FormData();



	   formData.append('user_id',  this.state.userId);


	   formData.append('reciever_id', 0);
	   formData.append('total_packs', this.state.prodcartarr.length);
	   formData.append('status', 0);
	   formData.append('updated_by', this.state.userId);
	   formData.append('products', JSON.stringify(this.state.prodcartarr));


			console.log(this.state.prodcartarr);
  console.log(formData);

    return fetch('https://mypledgeapp.com/orderstore',{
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
	  console.log("response image", responseJson)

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

			   AsyncStorage.removeItem(myAppConst.USER_CART_DATE);

			   this.setState ({prodcartarr: []}, function(){

							  console.log('Productordernew length of array===', this.state.prodcartarr);
							   //this.props.navigation.navigate('OrderHistoryRetailer')

							   this.props.navigation.navigate("PendingOrdersRetailers", {
										  name: "PlaceOrderNew",
										  });

                            }.bind(this));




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
                     console.log('data cart', data)


					this.handleBackButtonClick();


  };



		handleBackButtonClick() {
			this.props.navigation.state.params.onSelect1('dummy');
    this.props.navigation.goBack(null);

	//this.props.navigation.closeDrawer();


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



								<Text style={{flex:8, fontFamily:'museo900-regular-webfont', textAlign:'center', justifyContent:'center' ,paddingRight:5,  paddingTop: 5, fontSize:18}}>{myConstClass.place_order_title}</Text>

								<TouchableOpacity activeOpacity={.5} onPress={this.navigatetoplaceorder} style={{flex:1,alignItems:'flex-start',}}>
									<Image
									  style = {{height:25, width:25, marginRight: 5, marginTop: 5,alignSelf:'center'}}
									 source={require('../../assets/add.png')}
								 />
								</TouchableOpacity>

						</View>



				</View>




				 <ScrollView contentContainerStyle={styles.contentContainer}>





						   {this.state.prodcartarr.map((data, key) => (

						   <View
								  style = {{flexDirection: 'row',

								  borderRadius:8, borderWidth: 0.4, borderColor: '#d3d3d3', marginTop:10,

							       shadowOpacity: 0.5,
									shadowColor: 'black',
									shadowOffset: { height: 1, width: 1 },

									shadowRadius: 1,
									elevation: 1,
									paddingBottom:10,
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
								      style = {{flexDirection: 'column', flex:5,
                                      paddingLeft:7, paddingRight:3,

									  justifyContent:'center'

									  }}
								       >

									   <View
										  style = {{flexDirection: 'row',marginTop:5 }}
										   >
										  <Text style={{ marginLeft: 3, color:'#ba2123', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,marginTop:7}}>Type</Text>

									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#000000', fontSize: 10,   marginTop: 8, fontFamily:'museo500-regular-webfont', }}>Bottle</Text>

										 </View>


										<View
										  style = {{flexDirection: 'row',marginTop:5 }}
										   >
										  <Text style={{ marginLeft: 3, color:'#ba2123', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,}}>Brand</Text>

									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#000000', fontSize: 10,   fontFamily:'museo500-regular-webfont', flexWrap: 'wrap'}}>{data.brand_name}</Text>

										 </View>

										 <View
										  style = {{flexDirection: 'row',marginTop:5 }}
										   >
										  <Text style={{ marginLeft: 3, color:'#ba2123', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,}}>Flavour</Text>

									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#000', fontSize: 10,  fontFamily:'museo500-regular-webfont' }}>{data.flavor_name},</Text>
										 <Text style={{ marginLeft: 5, textAlign:'left',color:'#000', fontSize: 10,   fontFamily:'museo500-regular-webfont'}}>{data.size},</Text>
										 <Text style={{ marginLeft: 5, textAlign:'left',color:'#000', fontSize: 10,   fontFamily:'museo500-regular-webfont'}}>{data.finalweight} KG</Text>
										 </View>


										 <View
										  style = {{flexDirection: 'row',marginTop:5, alignItems:'center',  }}
										   >
										  <Text style={{ marginLeft: 3, color:'#ba2123', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,}}>Packs</Text>

									    <Text style={{ marginLeft: 5, textAlign:'left',color:'#000', fontSize: 10,  fontFamily:'museo500-regular-webfont' }}>{data.qty}</Text>


										 </View>

										 <View
										  style = {{flexDirection: 'row',marginTop:5 }}
										   >

                                            <Text style={{ marginLeft: 3, color:'#ba2123', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,}}>Comments</Text>
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#000', fontSize: 10,   fontFamily:'museo500-regular-webfont' }}>{data.comment == ""?'N/A': data.comment}</Text>

										 </View>




								</View>




								<View
								style = {{flex:2 ,flexDirection:'column', marginRight:7, flex:1,marginRight:7, alignItems:'center', justifyContent:'center',

								 marginRight:20,


								}}
								>






								   <TouchableOpacity activeOpacity={.5} onPress= {this.editorder.bind(this, key)} >
										 <Image
												  style = {{height:50, width:40, alignSelf:'center', marginTop:2}}
												 source={require('../../assets/edit_order.png')}
											 />
									  </TouchableOpacity>

								     <TouchableOpacity activeOpacity={.5} onPress= {this.delete.bind(this, key)}>
										 <Image
												  style = {{height:40, width:35, alignSelf:'center', marginTop:5}}
												 source={require('../../assets/new_del.png')}
											 />
									  </TouchableOpacity>




						    </View>

							  </View>
						  ))}


                         </ScrollView>



						  {this.state.buttonshow &&

						  <View>
						  <Text style={{ marginLeft: 5, textAlign:'center',color:'#000', fontSize: 15,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont'}}>Total Weight:{this.state.total_weight} KG</Text>


						  <View

						  style= {{width:'100%',  alignItems:'center',justifyContent:'center', marginTop:5}}
						  >
							 <TouchableHighlight
							 disabled={this.state.isWebServiceCall}
							  style={styles.submit}
							  onPress={this.submitbnew}
							  underlayColor='#ff0000'>
								<Text style={styles.submitText}>{myConstClass.btn_place_order}</Text>
				           </TouchableHighlight>

						   </View>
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
    paddingVertical: 20,
	paddingLeft:10,
	paddingRight:10,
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
			 	 paddingLeft:14,paddingRight:14,paddingTop:12,paddingBottom:12,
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
