	import React from 'react';
	import { StyleSheet, Text, View,Image,TouchableOpacity, ScrollView, BackHandler ,AsyncStorage  } from 'react-native';
import { StackActions, NavigationActions } from 'react-navigation';
import Loader from '../loader';
import {  Notifications } from 'expo';

import * as myAppConst from '../AppConstants';
import * as myConstClass from '../EnConstant';
	export default class QRHistoryRetailer extends React.Component {

		static navigationOptions = {
		title: '',
		 header: null,
	  };


	   constructor(props) {
		    super(props);
			 this.arr = [],
		    this.state= {

			userId:'',
              totalPageCount:0,
			  currentPage:1,
			  orderHist:[],
			  currendate:'',
			  isLoading: false,
			  noddata: true,
			  imagepath:'',
			  comefromdata:'no',
			  user_role:'',


			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.getQRHistoryRetailernew = this.getQRHistoryRetailernew.bind(this);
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
		var comefrom  = this.props.navigation.state.params.coming_from;


	this.setState ({comefromdata: comefrom}, function(){
			                  //alert(this.state.full_code+"");

                            }.bind(this));
	}catch(error){

	}






					  AsyncStorage.getItem(myAppConst.USER_ROLE).then((value) => {



						  this.setState ({user_role: value+""}, function(){
			                  //alert(this.state.full_code+"");

                            }.bind(this));


					  }).done();


					   AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                               this.getQRHistoryRetailer();
                            }.bind(this));


					  }).done();


}

componentWillUnmount() {
	this.focusListener.remove();
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}


componentDidUpdate(prevProps) {

  }


		handleBackButtonClick() {

			if(this.state.comefromdata === 'distributor'){

	this.props.navigation.state.params.onSelect2('data')
    this.props.navigation.goBack(null);
			}else if(this.state.comefromdata === 'noti'){
			this.props.navigation.goBack(null);
			}

			else{
				 //this.props.navigation.goBack(null);
				 this.changeroute();
			}
	//this.props.navigation.closeDrawer();


    return true;
}





 getQRHistoryRetailer = async () => {

	this.setState({isLoading:true})
	 let urllocal = 'https://mypledgeapp.com/getqrhistor/'+this.state.userId;
	 //let urllocal = 'https://mypledgeapp.com/getqrhistor/19';

		 console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		if(responseJson.status == true){


			if(responseJson.data.length>0){
				this.arr = [];

			 this.setState({noddata: false})
			responseJson.data.map( (v,i)=>{

					var objcart = {'qr_code':v.qr_code, 'recieved_amount': v.recieved_amount, 'scanning_date':v.scan_time, 'scanning_time':v.scan_date}

				  this.arr.push(objcart);


			});

			console.log('array data', this.arr);

			               this.setState ({orderHist: this.arr}, function(){

                                         console.log('array data state', this.state.orderHist);
                                  }.bind(this));


			}else{

				this.setState({noddata: true})

			}


			//this.onPhoneComplete()
		}else{

			this.setState({noddata: true})
			//alert('User is not Authorised')
		}
      console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });


   };




   getQRHistoryRetailernew = async () => {

	this.setState({isLoading:true})
	 let urllocal = 'https://mypledgeapp.com/getQRHistory/'+this.state.userId;

		 console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		if(responseJson.status == true){




		    responseJson.data.map( (v,i)=>{

				var objcart = {'qr_code':v.qr_code, 'recieved_amount': v.recieved_amount, 'scanning_date':v.scan_time, 'scanning_time':v.scan_date}

				this.arr.push(objcart);


			});

			console.log('array data', this.arr);



			               this.setState ({orderHist: this.arr}, function(){

                                         console.log('array data state', this.state.orderHist);
                                  }.bind(this));



		}else{


			//alert('User is not Authorised')
		}
      console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });


   };


   detailPage(data){
	     console.log('id',data.order_id)
		 this.props.navigation.navigate("AddKaryanaStore", {
    name: "QRHistoryRetailer",

	orderId:data.order_id,
	storename: data.assigned_user
  });

   }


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



								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18, paddingRight:5, fontFamily:'museo900-regular-webfont',  paddingTop: 5}}>{myConstClass.qr_code_history}</Text>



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

											// this.getQRHistoryRetailernew()
											}.bind(this));



							}
					}

				  }}


				 >

				 {this.state.noddata &&

					 <View
					 style = {{alignItems:'center', justifyContent:'center', height:400}}
					 >

					  <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 18,  height:25, marginTop: 70, fontFamily:'museo500-regular-webfont', textAlign:'center'}}>No result found</Text>

										 </View>
				 }




				             { !this.state.noddata &&     this.state.orderHist.map((data, key) => (

							  <TouchableOpacity activeOpacity={.5} style={{flex:1,alignItems:'flex-start',}} key={key}>
							 <View
								  style = {{flexDirection: 'row', marginLeft:20, marginRight:20,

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
									  backgroundColor:'#e8e8e8',
										paddingVertical: 5,
									  justifyContent:'center',
									  flexDirection:'column',
									    borderBottomLeftRadius:10,
									   borderTopLeftRadius: 10,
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
											 <Text style={{ color:'#ff0000', fontSize: 14, paddingRight:5, fontFamily:'museo900-regular-webfont', }}>{data.scanning_date.split(',')[1].trim()}</Text>
											 </View>

											 <View style={{ marginTop:5, marginLeft:7}}>
											 <Text style={{  color:'#ff0000', fontSize: 14, paddingRight:5, fontFamily:'museo500-regular-webfont', }}>{data.scanning_date.split(',')[0].trim()}{","+data.scanning_date.split(',')[2].trim()}</Text>
											 </View>

											 <View style={{ marginTop:5, marginLeft:7}}>
											 <Text style={{  color:'#ff0000', fontSize: 14, paddingRight:5, fontFamily:'museo500-regular-webfont', }}>{data.scanning_time}</Text>
											 </View>




										 </View>




									<View
								      style = {{flexDirection: 'column', flex:6.4,
                                      padding:7, paddingRight:3,
									    borderRadius:12,
									  backgroundColor:'#ffffff',
									   justifyContent:'center',
									  flexDirection:'column',
									  }}
								       >

									     <View style={{ flex:7,  marginTop:7, marginLeft:5, flexDirection: 'row'}}>
										 			<Text style={{ color:'#000000', fontSize: 15, paddingRight:5, fontFamily:'museo500-regular-webfont', }}>Qr Code :</Text>
											    <Text style={{ color:'#585858', fontSize: 14, paddingRight:5, fontFamily:'museo500-regular-webfont'}}> {data.qr_code}</Text>
											 </View>

											 <View style={{ flex:7,  marginTop:7, marginLeft:5, flexDirection: 'row'}}>
										 			<Text style={{ color:'#000000', fontSize: 15, paddingRight:5, fontFamily:'museo500-regular-webfont', }}>Recieved Amount :</Text>
											    <Text style={{ color:'#585858', fontSize: 14, paddingRight:5, fontFamily:'museo500-regular-webfont'}}> {data.recieved_amount}</Text>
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
