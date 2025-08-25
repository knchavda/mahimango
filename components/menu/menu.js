import React, { Component } from "react";
import {
  StatusBar,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  AsyncStorage,
    ImageBackground,Linking,Alert,
  View
} from "react-native";
import * as Font from 'expo-font';
import NetInfo from '@react-native-community/netinfo';
import { NavigationActions } from "react-navigation";
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import * as myConstClass from '../EnConstant';
var st = require('./styles/styles');
const user = require("./assets/k1/k8.png");
const b = require("./assets/k1/k1.png");
const t = require("./assets/k1/k2.png");
const fp = require("./assets/menu_icons/fuel-planner.png");
const fbo = require("./assets/menu_icons/fbo-data.png");
const flightplans = require("./assets/menu_icons/flight-plans.png");
const setting = require("./assets/menu_icons/cusstomer-service-side-menu.png");
const logout = require("./assets/menu_icons/logout.png");
const close = require("./assets/menu_icons/close.png");
import Icon from 'react-native-vector-icons/Feather';
import * as myAppConst from '../AppConstants';

import { StackActions } from 'react-navigation';
import CheckBox from 'react-native-checkbox';
class DrawerMenu extends Component {
  constructor(props) {
      super(props)
      this.state = {
        DrawerType: '',
		data:'',
		name:'chevron-right',
		 count: 1,
		 item:false,fontLoaded: false,

		 homeRetailer:true,
		 myprofileretailer: true,
		 addorderretailer:true,
		 orderhistoryretailer:true,
		 targethistoryretailer:true,
		 scanqrcoderetailer:true,
		 catalogueretailer:true,

		 rollType1 : undefined,
		 rollType2:undefined,
		 rollType3:undefined,



      };

	  this.navigatetoscreeen = this.navigatetoscreeen.bind(this);
	  this.navigatetoscreeenorderhist = this.navigatetoscreeenorderhist.bind(this);
	  this.navigatetotargetHistory = this.navigatetotargetHistory.bind(this);
	  this.navigatetoFeedback = this.navigatetoFeedback.bind(this);
	   this.navigatetoaddorder = this.navigatetoaddorder.bind(this);
	    this.navigatetoaddorderDist = this.navigatetoaddorderDist.bind(this);
	  this.navigateToQrScanner = this.navigateToQrScanner.bind(this);
	   this.navigateToHome = this.navigateToHome.bind(this);
	  this.navigatetodispatcHistory = this.navigatetodispatcHistory.bind(this);
	  this.navigatetoretailerlist = this.navigatetoretailerlist.bind(this);
	  this.navigatetocatalogue = this.navigatetocatalogue.bind(this);
	  this.navigateToAddClaim = this.navigateToAddClaim.bind(this);
	  this.navigatetofieldHistory = this.navigatetofieldHistory.bind(this);
	   this.navigatetoaddcustomer = this.navigatetoaddcustomer.bind(this);
	    this.navigatetotasklist = this.navigatetotasklist.bind(this);
	    this.navigatetoretalerprscreeen = this.navigatetoretalerprscreeen.bind(this);
	  this.navigateToQrScannerHistory = this.navigateToQrScannerHistory.bind(this);
    this.navigateToQrScannerHistoryDist = this.navigateToQrScannerHistoryDist.bind(this);

	  this.navigatetoscreeenorderretOrderHist = this.navigatetoscreeenorderretOrderHist.bind(this);

	    this.navigatetotargetRetailerHistory = this.navigatetotargetRetailerHistory.bind(this);
	  this.navigatetoSaleProfilescreeen = this.navigatetoSaleProfilescreeen.bind(this);

	   this.navigatetotargetHistorySales = this.navigatetotargetHistorySales.bind(this);
	   this.logoutpopup = this.logoutpopup.bind(this);
	   this.navigatetoscreeenordersalesOrderHist = this.navigatetoscreeenordersalesOrderHist.bind(this);
	   this.navigatetoaddcustomerdispatcher = this.navigatetoaddcustomerdispatcher.bind(this);

	    this.navigatetomyretailers = this.navigatetomyretailers.bind(this);
		this.navigatetotargetdetails = this.navigatetotargetdetails.bind(this);

	   //this.UpdateUserList = this.UpdateUserList.bind(this);


  }


  componentWillMount() {

		  AsyncStorage.getItem(myAppConst.USER_ROLE).then((value) => {


								  if(value == 6  || value == 5 || value == 4){
									  //alert("rollType1"+value)
									this.setState({rollType1: value})
									 this.setState({rollType2: undefined})
									  this.setState({rollType3: undefined})
								  }else if(value == 7){
									 //  alert("rollType2"+value)
									  this.setState({rollType2: value})
									  this.setState({rollType1: undefined})

									  this.setState({rollType3: undefined})

								  }else if(value == 8){
									  // alert("rollType3"+value)

									  this.setState({rollType3: value})
									  this.setState({rollType1: undefined})
									 this.setState({rollType2: undefined})

								  }
							  }).done();
		  }


  _navigate(route) {
    return this.props.navigation.dispatch(
      NavigationActions.reset({
        index: 0,
        actions: [NavigationActions.navigate({ routeName: `${route}` })]
      })
    );
  }
  async componentDidMount() {

  }
  async componentWillReceiveProps()
  {
    const DrwType = await AsyncStorage.getItem('DrawerMenuType');
    this.setState({DrawerType: DrwType});
  }



  logoutpopup(){
	  Alert.alert(
  'Logout',
  'Are you sure you want to logout?',
  [

    {text: 'Cancel', onPress: () => console.log('Cancel Pressed'), style: 'cancel'},
    {text: 'OK', onPress: () => this._logoutUser()},
  ],
  { cancelable: true }
)
  }


 _logoutUser = async() => {
  //console.log(this.props.navigation.navigate('Home'));





  this.props.navigation.closeDrawer()
   AsyncStorage.removeItem(myAppConst.LOGINMOBILENUMBER);
    AsyncStorage.removeItem(myAppConst.CONFIRMATIONIDFIREBASE);
	 AsyncStorage.removeItem(myAppConst.USER_ROLE);
	 AsyncStorage.removeItem(myAppConst.USER_ID);
	 AsyncStorage.removeItem(myAppConst.USER_IMAGE);
	 // AsyncStorage.removeItem(myAppConst.USER_CART_DATE);
	  AsyncStorage.removeItem(myAppConst.TRACKER_ON_OFF)
	AsyncStorage.removeItem(myAppConst.PUNCH_IN_TIME)
	AsyncStorage.removeItem(myAppConst.USER_VERIFIED);
	AsyncStorage.removeItem(myAppConst.REDIRECT);
  const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'Login' })],
								});
								this.props.navigation.dispatch(resetAction);

}


navigatetoSaleProfilescreeen(){
	this.props.navigation.closeDrawer()

	 NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	  this.props.navigation.navigate('ProfileSales');

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })

}

navigatetotargetdetails(){
	this.props.navigation.closeDrawer()


	 NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	 this.props.navigation.navigate('TargetDetails');

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })

}


navigatetoretalerprscreeen(){
	this.props.navigation.closeDrawer()


	 NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	 this.props.navigation.navigate('ProfileRetailer');

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })


}



navigatetomyretailers(){


	this.props.navigation.closeDrawer()


	NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	 this.props.navigation.navigate('RetailerListSales');

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })

}


navigatetotasklist(){
	this.props.navigation.closeDrawer()

	  this.props.navigation.navigate('ClaimDetail');
}

navigatetoaddcustomer(){
	this.props.navigation.closeDrawer()


	   //this.props.navigation.navigate('ClaimDetail');

	   NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	this.props.navigation.navigate('AddCustomer');

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })



}

/* navigatemyretailer(){
	this.props.navigation.closeDrawer()


	 NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	 this.props.navigation.navigate('UpdateUserList');

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })


} */


navigatetoaddcustomerdispatcher(){
	this.props.navigation.closeDrawer()


	   //this.props.navigation.navigate('ClaimDetail');

	   NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	      this.props.navigation.navigate('AddCustomerNew');

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })



}

navigatetofieldHistory(){
	this.props.navigation.closeDrawer()


	   //this.props.navigation.navigate('ClaimDetail');
	    NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	 this.props.navigation.navigate('maphistory');

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })


}

navigateToAddClaim(){
	this.props.navigation.closeDrawer()


	   //this.props.navigation.navigate('ClaimDetail');
	   this.props.navigation.navigate('FieldMap');

}

navigatetoretailerlist(){
	this.props.navigation.closeDrawer()


	   NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	  this.props.navigation.navigate('RetailerList');

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })



}


navigatetocatalogue(){
	this.props.navigation.closeDrawer()


	/* FileSystem.downloadAsync(
  'http://www.gadgetsaint.com/wp-content/uploads/2016/11/cropped-web_hi_res_512.png',
  FileSystem.documentDirectory + '/small.png'
)
  .then(({ uri }) => {
    console.log('Finished downloading to ', uri);
	alert("uri"+uri);
  })
  .catch(error => {
    console.error(error);
	alert("error"+error);
  }); */


	this.props.navigation.navigate('Catalog')

}



navigatetodispatcHistory(){
	this.props.navigation.closeDrawer()

	  NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	  this.props.navigation.navigate('DispatchHistory')

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })



}

navigateToQrScannerHistoryDist () {
  //alert('Here');
  this.props.navigation.navigate('QRHistory')
  this.props.navigation.closeDrawer()
}

navigateToQrScannerHistory(){
      this.props.navigation.navigate('QRHistoryRetailer')
			this.props.navigation.closeDrawer()
}


		navigateToQrScanner(){

			this.props.navigation.closeDrawer()


	       this.props.navigation.navigate('QrCodeScanner')
		}



   navigatetoscreeen(){
	   this.props.navigation.closeDrawer()


	  NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	  this.props.navigation.navigate('Profile')

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })




   }




   navigateToHome(){
	   this.props.navigation.closeDrawer()
   }

   navigatetoscreeenorderhist(){
	   this.props.navigation.closeDrawer()


NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	  this.props.navigation.navigate('OrderHistory')

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })






   }


   navigatetoscreeenordersalesOrderHist(){
	    this.props.navigation.closeDrawer()

	 NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	 this.props.navigation.navigate('OrderHistorySales')

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })


   }

   navigatetoscreeenorderretOrderHist(){
	   this.props.navigation.closeDrawer()

	     NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	 this.props.navigation.navigate('OrderHistoryRetailer')

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })
	   //this.props.navigation.navigate('OrderHistory')

   }


  navigatetotargetHistorySales(){
	  this.props.navigation.closeDrawer()


       //this.props.navigation.navigate('DispatchHistory')

	  NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	this.props.navigation.navigate('TargetHistory')

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })


  }


   navigatetotargetHistory(){
	   this.props.navigation.closeDrawer()


       //this.props.navigation.navigate('DispatchHistory')

	  NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	this.props.navigation.navigate('TargetHistory')

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })


   }

   navigatetotargetRetailerHistory(){
	    this.props.navigation.closeDrawer()


       //this.props.navigation.navigate('DispatchHistory')

	    NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	this.props.navigation.navigate('TargetHistory')

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })


   }


    navigatetoFeedback(){
	   this.props.navigation.closeDrawer()




	   this.props.navigation.navigate('Feedback')
   }

navigatetoaddorder(){

	this.props.navigation.closeDrawer()


 NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	this.props.navigation.navigate('PlaceOrder')

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })





}

navigatetoaddorderDist(){
	this.props.navigation.closeDrawer()

	NetInfo.fetch().then(state => {
           if(state.isConnected)
           {

	      this.props.navigation.navigate('PlaceOrderDist')

		   }else{
			   alert('Please check internet connectivity')
		   }
	 })



}



render() {
	   const { navigation } = this.props
	   const { rollType1 } = this.state;
     const { rollType2 } = this.state;
	 const { rollType3 } = this.state;

	return (




	 <View style={st.container}>
	{rollType1 &&
   	  <View style={st.container}>




	      <View style={{flex:0.4}}>
		    <View style={st.closeView}>
		       <TouchableOpacity activeOpacity={.5} onPress={() => this.props.navigation.closeDrawer()} style={{alignItems:'flex-start',flex:1,flexDirection:'row'}}>

			   <Text style={{fontSize:16,fontWeight: 'bold',color:'#000000',marginLeft:5,fontFamily:'museo900-regular-webfont'}}>{myConstClass.close}</Text>
			    <Image
							  style = {{height:23, width:23, marginLeft: 3}}
					       source={require('../../assets/cross.png')}
						  />
			   </TouchableOpacity>

		    </View>
		   </View>


           <View style={st.header}>

		  	<KeyboardAwareScrollView ref='scroll'>
		  <View style={{paddingTop:0,paddingBottom:10}}>
		   <TouchableOpacity activeOpacity={.5} onPress={ this.navigateToHome}>
				  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.home}</Text>

						   </View>
				  </View>
			</TouchableOpacity>
			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoretalerprscreeen}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						   <Text style={st.mtxt}>{myConstClass.myprofile}</Text>

						   </View>
				  </View>
			</TouchableOpacity>

		{/*	<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoaddorderDist}>
					  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						   <Text style={st.mtxt}>{myConstClass.add_order}</Text>

						   </View>
				  </View>
			</TouchableOpacity>*/}


			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={ this.navigateToQrScannerHistoryDist}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.qr_code_history}</Text>

						   </View>
				  </View>
			</TouchableOpacity>




			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoscreeenorderhist}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.order_history}</Text>

						   </View>
				  </View>
			</TouchableOpacity>


			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetodispatcHistory}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.dispatch_history}</Text>

						   </View>
				  </View>
			</TouchableOpacity>


			{rollType1 == '4' &&
			<View>
			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoretailerlist}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.assign_user_distributor}</Text>

						   </View>
				  </View>
			</TouchableOpacity>
			</View>
			}


			{rollType1 == '5' &&
			<View>
			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoretailerlist}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.assign_user_cf}</Text>

						   </View>
				  </View>
			</TouchableOpacity>
			</View>
			}


			{rollType1 == '6' &&
			<View>
			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoretailerlist}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.retailer_list}</Text>

						   </View>
				  </View>
			</TouchableOpacity>
			</View>
			}






			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoaddcustomerdispatcher}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.add_customer_title}</Text>

						   </View>
				  </View>
			</TouchableOpacity>



			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoFeedback}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.feedback}</Text>

						   </View>
				  </View>
			</TouchableOpacity>


		{/*	<View style={{height:10}}></View>
			<TouchableOpacity activeOpacity={.5} onPress={this.navigatetotargetdetails}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.targetdetails}</Text>

						   </View>
				  </View>
			</TouchableOpacity>*/}

			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetotasklist}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.my_task_list}</Text>

						   </View>
				  </View>
			</TouchableOpacity>


			<View style={{height:10}}></View>


			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetocatalogue}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.catalogue}</Text>

						   </View>
				  </View>
			</TouchableOpacity>






			<View style={{height:10, }}></View>

		  <TouchableOpacity activeOpacity={.5} onPress={() => this.logoutpopup()}>
				  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						   <Text style={st.mtxt}>{myConstClass.logout}</Text>

						   </View>
				  </View>
			</TouchableOpacity>

		  </View>


          </KeyboardAwareScrollView>

		   </View>


	  </View>
	}


	  {rollType2 &&
   	  <View style={st.container}>
	      <View style={{flex:0.4}}>
		    <View style={st.closeView}>
		       <TouchableOpacity activeOpacity={.5} onPress={() => this.props.navigation.closeDrawer()} style={{alignItems:'flex-start',flex:1,flexDirection:'row'}}>

			   <Text style={{fontSize:16,fontWeight: 'bold',color:'#000000',marginLeft:5,fontFamily:'museo900-regular-webfont'}}>{myConstClass.close}</Text>
			    <Image
							  style = {{height:23, width:23, marginLeft: 3}}
					       source={require('../../assets/cross.png')}
						  />
			   </TouchableOpacity>

		    </View>
		   </View>
           <View style={st.header}>
		  	<KeyboardAwareScrollView ref='scroll'>
		  <View style={{paddingTop:0,paddingBottom:10}}>
		   <TouchableOpacity activeOpacity={.5} onPress={ this.navigateToHome}>
				  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.home}</Text>

						   </View>
				  </View>
			</TouchableOpacity>


			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoscreeen}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						   <Text style={st.mtxt}>{myConstClass.myprofile}</Text>

						   </View>
				  </View>
			</TouchableOpacity>

      <View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={ this.navigateToQrScannerHistory}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.qr_code_history}</Text>

						   </View>
				  </View>
			</TouchableOpacity>

		{/*	<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoaddorder}>
					  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						   <Text style={st.mtxt}>{myConstClass.add_order}</Text>

						   </View>
				  </View>
			</TouchableOpacity>*/}

			<View style={{height:10}}></View>
				 <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoscreeenorderretOrderHist}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.order_history}</Text>

						   </View>
				  </View>
			</TouchableOpacity>








			{/*}<View style={{height:10}}></View>


			  <TouchableOpacity activeOpacity={.5} onPress={ this.navigateToQrScanner}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.scan_code}</Text>

						   </View>
				  </View>
			</TouchableOpacity>*/}

			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoFeedback}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.feedback}</Text>

						   </View>
				  </View>
			</TouchableOpacity>




		{/*	<View style={{height:10}}></View>
			<TouchableOpacity activeOpacity={.5} onPress={this.navigatetotargetdetails}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.targetdetails}</Text>

						   </View>
				  </View>
			</TouchableOpacity>*/}


			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetotasklist}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.my_task_list}</Text>

						   </View>
				  </View>
			</TouchableOpacity>



			<View style={{height:10}}></View>


			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetocatalogue}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.catalogue}</Text>

						   </View>
				  </View>
			</TouchableOpacity>










			<View style={{height:10, }}></View>

		  <TouchableOpacity activeOpacity={.5} onPress={() => this.logoutpopup()}>
				  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						   <Text style={st.mtxt}>{myConstClass.logout}</Text>

						   </View>
				  </View>
			</TouchableOpacity>

		  </View>


          </KeyboardAwareScrollView>

		   </View>
		 </View>
	}




	  {rollType3 &&
   	 <View style={st.container}>
	      <View style={{flex:0.4}}>
		    <View style={st.closeView}>
		       <TouchableOpacity activeOpacity={.5} onPress={() => this.props.navigation.closeDrawer()} style={{alignItems:'flex-start',flex:1,flexDirection:'row'}}>

			   <Text style={{fontSize:16,fontWeight: 'bold',color:'#000000',marginLeft:5,fontFamily:'museo900-regular-webfont'}}>{myConstClass.close}</Text>
			    <Image
							  style = {{height:23, width:23, marginLeft: 3}}
					       source={require('../../assets/cross.png')}
						  />
			   </TouchableOpacity>

		    </View>
		   </View>
           <View style={st.header}>
		  	<KeyboardAwareScrollView ref='scroll'>
		  <View style={{paddingTop:0,paddingBottom:10}}>
		   <TouchableOpacity activeOpacity={.5} onPress={ this.navigateToHome}>
				  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.home}</Text>

						   </View>
				  </View>
			</TouchableOpacity>


			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoSaleProfilescreeen}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						   <Text style={st.mtxt}>{myConstClass.myprofile}</Text>

						   </View>
				  </View>
			</TouchableOpacity>



			<View style={{height:10}}></View>
				 <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoscreeenordersalesOrderHist}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.order_history}</Text>

						   </View>
				  </View>
			</TouchableOpacity>



			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetofieldHistory}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						   <Text style={st.mtxt}>{myConstClass.field_map_history}</Text>

						   </View>
				  </View>
			</TouchableOpacity>




			{/*<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetotargetHistorySales}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.target_history}</Text>

						   </View>
				  </View>
			</TouchableOpacity>*/}


			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoaddcustomer}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.add_customer_title}</Text>

						   </View>
				  </View>
			</TouchableOpacity>



			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetomyretailers}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.assign_user}</Text>

						   </View>
				  </View>
			</TouchableOpacity>


			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetotasklist}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.my_task_list}</Text>

						   </View>
				  </View>
			</TouchableOpacity>



		{/*	<View style={{height:10}}></View>
			<TouchableOpacity activeOpacity={.5} onPress={this.navigatetotargetdetails}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.targetdetails}</Text>

						   </View>
				  </View>
			</TouchableOpacity>*/}



			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetocatalogue}>
				 	  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						  <Text style={st.mtxt}>{myConstClass.catalogue}</Text>

						   </View>
				  </View>
			</TouchableOpacity>










			<View style={{height:10, }}></View>

		  <TouchableOpacity activeOpacity={.5} onPress={() => this.logoutpopup()}>
				  <View style={st.mnuv}>

						  <View style={{alignItems:'center',justifyContent:'center'}}>

						   <Text style={st.mtxt}>{myConstClass.logout}</Text>

						   </View>
				  </View>
			</TouchableOpacity>

		  </View>


          </KeyboardAwareScrollView>

		   </View>
		 </View>
	}










	 </View>













    );


  }
}


DrawerMenu.defaultProps = {};

DrawerMenu.propTypes = {};

export default DrawerMenu;
