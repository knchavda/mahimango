	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler, Picker  ,Alert, AsyncStorage, ToastAndroid, KeyboardAvoidingView} from 'react-native';
import { NavigationActions } from "react-navigation";
import Loader from '../loader';

import * as myAppConst from '../AppConstants';
	import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import * as myConstClass from '../EnConstant';
import Grid from 'react-native-grid-component';
import {  Notifications } from 'expo';

	export default class UpdatePlaceOrderCf extends React.Component {

		static navigationOptions = {
		title: '',
		 header: null,
	  };


	   constructor(props) {
		    super(props);
			this.cartArr = [];
		    this.state= {
			  flavour_message:'',
			  commenttype:'',
			  language:'',
				weight:'',
			  selectitem:[],

			  flavorList:[],
              flavorLabel :'--Select Flavour--',
			  flavorItem :'',

			  brandList:[],
              brandLabel :'',
			  brandItem :'',

			  quantityList:[],
              quantityLabel :'',
			  quantityItem :'',

			  isLoading: false,
			 isWebServiceCall: false,
			 userId:'',

			 cartDataObject:[],
			 itemcount:'',
			 prod_id:'',
			 prod_name:'',

			 product_image:'',
			 colorback:'#ffffff',
			 cartCounter: 0,
			 pId: '',
			 prodobject :'',
			 position:'',
			 refreshdata: false,
			 user_role:'',
			 prodobjectall:[],


			}
			this.submit = this.submit.bind(this);
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.reset = this.reset.bind(this);
			this.navigatetoplaceCart = this.navigatetoplaceCart.bind(this);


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


			AsyncStorage.removeItem('updatecartarrdata')
			     try{
					 var dataall = this.props.navigation.state.params.prodobjectall;
					 console.log('dataall',dataall);
					 if(dataall == undefined){
						  this.setState({prodobjectall: ''})
					 }
					 else{
						 this.setState({prodobjectall: dataall})
            }

				 }catch(error){

				 }


			  try{
				  var data = this.props.navigation.state.params.prodobject;
			   var pos = this.props.navigation.state.params.position;
				  var totalW = this.props.navigation.state.params.totalW;


			  if(data === undefined ){

				  this.setState({prodobject: ''})
			   this.setState({position: '',totalW:''})

			  }else{
				 console.log('prod data',data)
				 var tw = parseInt(data.weight);
				 var quant = parseInt(data.quantity);
				  console.log('prod data1',quant)
					console.log('prod data2',tw)
					console.log('prod data3',totalW)
				 var currentW = tw*quant;
				 var str1 = totalW.split(' ');
         var currentWlatest = parseInt(str1[0])-currentW;
				 console.log('currentWlatest= ',currentWlatest);
			  this.setState({prodobject: data,weight:data.weight,totalW:currentWlatest})
			   this.setState({position: pos})
			  }



			  }catch(error){
				  this.setState({prodobject: ''})
			   this.setState({position: ''})
			  }




    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);

	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                               this. _getProd();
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


		submit() {

			//console.log('flavor',this.state.flavorItem)

     if(this.state.prod_id == ''){
		 alert('please select some product')
		 return;
	 }

	  if(this.state.brandItem == '' || this.state.brandItem == '-6'){
		 alert('please select some brand')
		 return;
	 }


	 if(this.state.flavorItem == '' || this.state.flavorItem == '-6'){
		 alert('please select some flavor')
		 return;
	 }

	  if(this.state.quantityItem == '' || this.state.quantityItem == '-6'){
		 alert('please select some size')
		 return;
	 }




	 if(this.state.itemcount == ''){
		 alert('please enter some quantity')
		 return;
	 }

	 if(this.state.itemcount == 0){
		 alert('Quantity cannot be zero')
		 return;
	 }


	 if(this.state.prodobject != ''){
		 var tw = parseInt(this.state.weight)*this.state.itemcount;
		 tw1 = this.state.totalW+tw;
  console.log('p=',tw);
  console.log('p=',tw1);
	 var objdata = {'product_id':this.state.prod_name,'pid':this.state.prod_id, 'flavour_id': this.state.flavorLabel,'fid':this.state.flavorItem,  'size_id':this.state.quantityLabel ,'sid':this.state.quantityItem, 'quantity': this.state.itemcount, 'additional_comments': this.state.commenttype, 'product_image': this.state.product_image, 'bid':this.state.brandItem, 'brand_id':this.state.brandLabel, 'position': this.state.position ,weight:this.state.weight, 'total_w' : tw1 }

         //console.log('final prod data',objdata )

	 this.props.navigation.state.params.onItemResend(objdata);
    this.props.navigation.goBack(null);

	}else if(this.state.prodobjectall.length>0){


		 for (var i= 0;i<this.state.prodobjectall.length; i++ ){

			 this.cartArr.push(this.state.prodobjectall[i]);
		 }



		  var objdata = {'product_id':this.state.prod_name,'pid':this.state.prod_id, 'flavour_id': this.state.flavorLabel,'fid':this.state.flavorItem,  'size_id':this.state.quantityLabel ,'sid':this.state.quantityItem, 'quantity': this.state.itemcount, 'additional_comments': this.state.commenttype, 'product_image': this.state.product_image, 'bid':this.state.brandItem, 'brand_id':this.state.brandLabel, 'position': this.state.position}

		  this.cartArr.push(objdata);

		 // console.log('final cart array', this.cartArr)



		  this.setState ({prodobjectall: this.cartArr}, function(){


							   // console.log('userdata', this.state.prodobjectall)

								AsyncStorage.setItem('updatecartarrdata', JSON.stringify(this.state.prodobjectall));

								 this.props.navigation.state.params.onItemResend1('update');
                               this.props.navigation.goBack(null);

                            }.bind(this));




	 }










}


   reset(){

	   this.setState ({prod_id: ''}, function(){



                            }.bind(this));

							this.setState ({flavorItem: ''}, function(){



                            }.bind(this));

							this.setState ({quantityItem: ''}, function(){



                            }.bind(this));

							this.setState ({itemcount: ''}, function(){



                            }.bind(this));

							this.textInput.clear()



							this.setState ({brandItem: ''}, function(){



                            }.bind(this));
							this.scroll.props.scrollToPosition(0, 0)



   }

		handleBackButtonClick() {
			//this.props.navigation.state.params.onSelect(this.state.cartDataObject);
    this.props.navigation.goBack(null);
	//this.props.navigation.closeDrawer();


    return true;
}





  navigatetoplaceCart(){

	   //this.props.navigation.navigate('PlaceOrderNew')


	         if(this.state.user_role == 4 || this.state.user_role == 5 || this.state.user_role == 6){

				 this.props.navigation.navigate("PlaceOrderDist", {
            name: "PlaceOrder",
			onSelect1: this.onSelect1,

		  });
			 }else if(this.state.user_role == 7){



				 this.props.navigation.navigate("PlaceOrderNew", {
            name: "PlaceOrder",
			onSelect1: this.onSelect1,

		  });
			 }




  }



  onSelect1 = data => {
                    // console.log('data cart', data)


					 AsyncStorage.getItem(myAppConst.USER_CART_DATE).then((value) => {

						if(value != null){

							this.setState({buttonshow:true})

					//	console.log(JSON.parse(value));

						var logarray = JSON.parse(value);

					//	console.log('Productordernew', logarray);
						this.cartArr = logarray;
						this.setState({cartCounter: logarray.length})

						  //  console.log('cartcounter', this.state.cartCounter);
						//	console.log('log array', this.cartArr);
						   this._getProd();

						}else{
							this.cartArr = []
							this.setState({cartCounter: 0})

						   // console.log('cartcounter', this.state.cartCounter);
						//	console.log('log array', this.cartArr);
						   this._getProd();
						}


					  }).done();


					 /* this.setState ({prodcartarr: data}, function(){

							  console.log('cart array', this.state.prodcartarr)



                            }.bind(this)); */


  };




   _getProd = async () => {

	this.setState({isLoading:true})
	 let urllocal = myAppConst.BASE_URL+'typeallshow/'+this.state.userId;;

	//	 console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		if(responseJson.success == 1){

			if(this.state.prodobject != ''){
			  var arr1 = []
			responseJson.data.map( (v,i)=>{


				var objnew ;


			                          if(v.id == this.state.prodobject.pid){
										  objnew  = {'id': v.id, 'product_name':v.product_name, 'language': v.language, 'product_image':v.product_image, 'isselected': true };
									  }else{
										  objnew  = {'id': v.id, 'product_name':v.product_name, 'language': v.language, 'product_image':v.product_image, 'isselected': false };
									  }


								   arr1.push(objnew);


						 })





			    this.setState ({selectitem: arr1}, function(){

							   this._getProddetails(this.state.prodobject.pid);


                            }.bind(this));
			}else if(this.state.prodobjectall.length>0){


				// console.log('arr pod all', this.state.prodobjectall)

				  var arr1 = []
			responseJson.data.map( (v,i)=>{


				               var objnew ;



										  objnew  = {'id': v.id, 'product_name':v.product_name, 'language': v.language, 'product_image':v.product_image, 'isselected': false };



								   arr1.push(objnew);


						 })





			    this.setState ({selectitem: arr1}, function(){




                            }.bind(this));

			}



			//this.onPhoneComplete()
		}else{


			alert('User is not Authorised')
		}
    //  console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });


   };



	_getProddetails =async (id) => {
		//console.log(id);




	this.setState({isLoading:true})
	 let urllocal = 'https://mypledgeapp.com/typeshow/'+id+'?uid='+this.state.userId;

		 //console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		if(responseJson.success == 1){



							var arr3= [];

			              var obj3  = {'id': -6, 'brand':'--Select Brand--'};

								   arr3.push(obj3);


			           responseJson.data.brand.map( (v,i)=>{


			                       var objnew  = {'id': v.id, 'brand':v.brand};

								  arr3.push(objnew);


						 })

						  //console.log('new array:', arr3)




							 this.setState ({brandList: arr3}, function(){
			                  //alert(this.state.full_code+"");

                            }.bind(this));






						if(!this.state.refreshdata  && this.prodobject != ''){

				this.setState({prod_id: this.state.prodobject.pid})
				this.setState({prod_name: this.state.prodobject.product_id})
				this.setState({product_image: this.state.prodobject.product_image})

			    this.setState({brandItem: this.state.prodobject.bid})
				 this.setState({brandLabel: this.state.prodobject.brand_id})

				 this.setState({flavorLabel: this.state.prodobject.flavour_id})
				 this.setState({flavorItem: this.state.prodobject.fid})

				  this.setState({quantityLabel: this.state.prodobject.size_id})
				   this.setState({quantityItem: this.state.prodobject.sid})
				   this.setState({itemcount: this.state.prodobject.quantity+""})
				   this.setState({commenttype: this.state.prodobject.additional_comments})

				   this.textInput.setNativeProps({text: this.state.prodobject.additional_comments})

				                  /*  this._getFlavor(this.state.prodobject.size_id);
								    this._getBrand(this.state.prodobject.flavour_id);*/

								     this._getFlavor(this.state.prodobject.bid);
								   this._getSize(this.state.prodobject.bid,this.state.prodobject.fid);


						}







			//this.onPhoneComplete()
		}else{


			alert('User is not Authorised')
		}
    //  console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });



	};



	_getFlavor =async (brand) => {
		//console.log(id);

	this.setState({isLoading:true})
	 let urllocal = myAppConst.BASE_URL+'getminefalavor/'+this.state.userId+'?type='+this.state.prod_id+"&brand="+brand ;



		// console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		if(responseJson.success == 1){



						var arr2= [];

			              var obj2  = {'id': -6, 'flavour':'--Select Flavour--'};

								   arr2.push(obj2);


			           responseJson.data.map( (v,i)=>{


			                       var objnew  = {'id': v.id, 'flavour':v.flavour, 'brand_id': v.brand_id};

								  arr2.push(objnew);


						 })

						  //console.log('new array:', arr2)




							 this.setState ({flavorList: arr2}, function(){
			                  //alert(this.state.full_code+"");

                            }.bind(this));


			//this.onPhoneComplete()
		}else{


			alert('User is not Authorised')
		}
    //  console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });



	};






	_getSize =async (brand,flavor) => {
		//console.log(id);

	this.setState({isLoading:true})
	 let urllocal = myAppConst.BASE_URL+'getminesizer/'+this.state.userId+'?type='+this.state.prod_id+"&brand="+brand+ "&flavour="+ flavor ;

		 //console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		if(responseJson.success == 1){

			var arr1= [];

			 var obj1  = {'id': -6, 'size':'--Select Size--'};

								   arr1.push(obj1);


			           responseJson.data.map( (v,i)=>{


			                      var objnew  = {'id': v.id, 'size':v.size_name, 'weight': v.weight};

								   arr1.push(objnew);


						 })

						//  console.log('new array:', arr1)
								 this.setState({quantityList: arr1}, function(){
					//	console.log('distri inner', this.state.distList)
						}.bind(this));




			//this.onPhoneComplete()
		}else{


			alert('User is not Authorised')
		}
    //  console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });



	};



_renderItem = (data, i) => (



	      <TouchableOpacity  onPress={() => this.showAlert(data)} key={i}>


					   <View
								   style= {{flexDirection:'column',alignItems:'center', justifyContent:'center',
                                   marginTop:5,

								   }}
								   key={i}
								   >


								   {data.isselected &&
									  <View
									   style= {{
                                       backgroundColor:'#cccccc',
									   borderRadius:7,
									   borderColor:'#cccccc',
									   borderWidth:1,
								       shadowColor: '#e3e3e3',
									shadowOffset: { height: 3, width: 3 },
									shadowOpacity: 0.5,
									shadowRadius: 1,
									elevation: 2,

								   }}


									  >
										 <Image
									        style = {{height:80, width:40, alignSelf:'center'}}
										   source={{uri:data.product_image}}
										  />
									  </View>

									   }


									   {!data.isselected &&
									  <View


									  >
										 <Image
									        style = {{height:80, width:40, alignSelf:'center'}}
										   source={{uri:data.product_image}}
										  />
									  </View>

									   }



									 {data.isselected &&
									  <Text style={{ color: '#ff0000',fontSize: 10,  fontFamily:'museo500-regular-webfont', marginTop:5}}>{data.product_name}</Text>
									 }

									 {!data.isselected &&
									  <Text style={{ color: '#000',fontSize: 10,  fontFamily:'museo500-regular-webfont', marginTop:5}}>{data.product_name}</Text>
									 }



								   </View>
	        </TouchableOpacity>

  );



 changecheckclick(status, data){

	// console.log(status, data.id)




 }

 showAlert = (name) => {

	  this.setState({refreshdata:true})

	   this.textInput.clear()

	   this.setState({flavorList:[]})
	this.setState({brandList:[]})
	this.setState({quantityList:[]})

	this.setState({flavorItem:''})
	this.setState({brandItem:''})
	this.setState({quantityItem:''})

	this.setState({flavorLabel:''})
	this.setState({brandLabel:''})
	this.setState({quantityLabel:''})
	this.setState({weightLabel:''})



		this.setState({itemcount:0})


		this.setState({flavorid:''})
		this.setState ({prod_name: name.product_name}, function(){
			                  //console.log('prod_name', this.state.prod_name)

                            }.bind(this));


	   //console.log('name', name.product_name);
	    this.setState({prod_id: name.id});

		 this.setState({product_image: name.product_image});


		this.setState({itemcount:''})
		this.setState({flavorid:''})

     this._getProddetails(name.id);

	  this.setState({product_image: name.product_image});


	   var temarray =  this.state.selectitem;
	   var arr2 = [];
	 this.state.selectitem.map( (v,i)=>{


			                        if(v.id == name.id){



										  var objnew  = {'id': v.id, 'product_name':v.product_name, 'language': v.language, 'product_image':v.product_image, 'isselected': true };

								          arr2.push(objnew);
										//this.state.selectitem[i].isselected = true

									}else{
										 var objnew  = {'id': v.id, 'product_name':v.product_name, 'language': v.language, 'product_image':v.product_image, 'isselected': false };

								          arr2.push(objnew);
									}




						 })


					this.setState({selectitem: arr2});


}



    pickerChangeFlavor(value,index){



	  this.state.flavorList.map( (v,i)=>{

  if( index == i ){

		   this.setState({flavorLabel: v.flavour}, function(){

			}.bind(this));



			this.setState({flavorItem: v.id}, function(){


			}.bind(this));

			if(i != 0){
			this._getSize(v.brand_id,v.id);
			}




  }

 })
   }


   pickerChangeBrand(value,index){



	  this.state.brandList.map( (v,i)=>{

  if( index == i ){

		   this.setState({brandLabel: v.brand}, function(){

			}.bind(this));

			this.setState({brandItem: v.id}, function(){


			}.bind(this));

          if(i != 0){
			this._getFlavor(v.id);
			}
  }

 })
   }



   pickerChangeSize(value,index){



	  this.state.quantityList.map( (v,i)=>{

  if( index == i ){

		   this.setState({quantityLabel: v.size}, function(){

			}.bind(this));

			 this.setState({weightLabel: v.weight}, function(){

			}.bind(this));

			this.setState({quantityItem: v.id}, function(){


			}.bind(this));

			//alert('value of i'+ i)



  }

 })
 }










  _renderPlaceholder = i => <View style={styles.item} key={i} />;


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



								<Text style={{flex:7, fontFamily:'museo900-regular-webfont', textAlign:'center', justifyContent:'center' ,paddingRight:5,  paddingTop: 5, fontSize:18}}>{myConstClass.update_order_prod}</Text>


								<TouchableOpacity activeOpacity={.5} onPress={this.navigatetoplaceCart} style={{alignItems:'flex-start', marginRight:5,}}>




								<View

								style = {{flexDirection:'row',flex:2,  marginBottom:3, alignItems:'center', justifyContent:'center', marginRight:12 }}

								>
								<Image
									  style = {{height:25, width:25, alignSelf:'center'}}
									 source={require('../../assets/add.png')}
								 />



								 </View>


								</TouchableOpacity>


						</View>



				</View>


				<KeyboardAwareScrollView

				 innerRef={ref => {
					this.scroll = ref
				  }}

				extraHeight={280} enableOnAndroid={true} keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.contentContainer}>

				           <View style={{ flexDirection:'row', marginTop: 20, marginLeft:10, alignItems:'center', justifyContent:'center'  }}>

					         <Text style={{ color: '#000000',fontSize: 13,  fontFamily:'museo700-regular-webfont'}}>{myConstClass.select_prod}</Text>


					      </View>


							<View
							  style={styles.select_prod_ui}

							  >


							   <Grid
							    itemWidth={100}
								 style={styles.list}
								renderItem={this._renderItem}
								renderPlaceholder={this._renderPlaceholder}
								data={this.state.selectitem}
								itemsPerRow={4}

							  />






						</View>




							   <View style={{ flexDirection:'row', marginTop: 20, marginLeft:10,}}>

					         <Text style={{ color: '#000000',fontSize: 13,  fontFamily:'museo700-regular-webfont' }}>Brand</Text>


					          </View>


							<View
							  style={styles.choose_flavor_ui}
							  >


							   <Picker
																	  selectedValue={this.state.brandItem}
																	  style={{ height: 20,width: '100%' }}


																	  onValueChange={(itemValue, itemIndex) => this.pickerChangeBrand(itemValue,itemIndex)}

																	  >



																	  {

																		  this.state.brandList.map( (v, i)=>{


																		   return <Picker.Item label={v.brand} value={v.id} key={i} />
																		  })

																		 }

																	</Picker>




							  </View>

							  <View style={{ flexDirection:'row', marginTop: 20, marginLeft:10,}}>

					          <Text style={{ color: '#000000',fontSize: 13,  fontFamily:'museo700-regular-webfont' }}>{myConstClass.flavor}</Text>


					          </View>


							<View
							  style={styles.choose_flavor_ui}
							  >



							                                 <Picker
																	  selectedValue={this.state.flavorItem}
																	  style={{ height: 20,width: '100%' }}


																	  onValueChange={(itemValue, itemIndex) => this.pickerChangeFlavor(itemValue,itemIndex)}

																	  >



																	  {

																		  this.state.flavorList.map( (v, i)=>{


																		   return <Picker.Item label={v.flavour} value={v.id} key={i} />
																		  })

																		 }

																	</Picker>




							  </View>

							  <View
							  style={{flexDirection:'row', height:50, marginTop: 10}}
							  >

							           <View
							           style={{flex: 4,flexDirection:'column', height:50}}
							           >



					          <Text style={{ color: '#000000',fontSize: 13,  fontFamily:'museo700-regular-webfont' }}>{myConstClass.bottle_size}</Text>





							<View
							  style={styles.bottle_size}
							  >



							                                 <Picker
																	  selectedValue={this.state.quantityItem}
																	  style={{ height: 20,width: '100%' }}


																	  onValueChange={(itemValue, itemIndex) => this.pickerChangeSize(itemValue,itemIndex)}

																	  >



																	  {

																		  this.state.quantityList.map( (v, i)=>{


																		   return <Picker.Item label={v.size} value={v.id} key={i} />
																		  })

																		 }

																	</Picker>




							  </View>

								  </View>

										   <View
										   style= {{flex:1, height:50}}
										   ></View>


										     <View
							                        style={{flex: 4,flexDirection:'column', height:50, marginLeft:10}}
							                   >

												   <Text style={{ color: '#000000',fontSize: 13,  fontFamily:'museo700-regular-webfont'}}>{myConstClass.Quantity}</Text>
													  <TextInput
														  style={styles.inpText}
														  returnKeyType = { "next" }
                                                           keyboardType={'numeric'}
														  placeholder={myConstClass.quantity}
														  onChangeText={(itemcount) => this.setState({itemcount})}
														  value={this.state.itemcount}
												  />
											 </View>

							         </View>






							    <View style={{ flexDirection:'row', marginTop: 40, marginLeft:10, }}>

					                <Text style={{ color: '#000000',fontSize: 13,  fontFamily:'museo700-regular-webfont' }}>{myConstClass.Additional_comments}</Text>


					         </View>


							  <KeyboardAvoidingView behavior="padding" enabled>
							 <TextInput
							 ref={input => { this.textInput = input }}
							  style={styles.inp_message}
							  placeholder={myConstClass.Additional_comments_placeholder}
							  onChangeText={(commenttype) => this.setState({commenttype})}
							  />


							 <TouchableHighlight
							  style={styles.submit}
							  onPress={this.submit}
							  underlayColor='#ff0000'>
								<Text style={styles.submitText}>{myConstClass.Update}</Text>
				           </TouchableHighlight>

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
	paddingBottom:20,
  },


  submit:{
	 height:45,
	 width:130,
    marginRight:10,
    marginLeft:10,
    marginTop:20,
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

		inpText:{
			marginTop:5,
			height:40,
			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,

			width : '100%',
			paddingLeft:7,
			fontFamily:'museo300-regular-webfont'
		},

		 item: {

    height: 100,
    margin: 1,

  },
  list: {
    flex: 1


  }



	});
