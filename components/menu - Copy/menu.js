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
import Expo from 'expo';
import { Font, AppLoading ,Video} from "expo";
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
import { FileSystem } from 'expo';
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
		 
		 
		 
      };
	  
	  this.navigatetoscreeen = this.navigatetoscreeen.bind(this);
	  this.navigatetoscreeenorderhist = this.navigatetoscreeenorderhist.bind(this);
	  this.navigatetotargetHistory = this.navigatetotargetHistory.bind(this);
	  this.navigatetoFeedback = this.navigatetoFeedback.bind(this);
	   this.navigatetoaddorder = this.navigatetoaddorder.bind(this);
	  this.navigateToQrScanner = this.navigateToQrScanner.bind(this);
	   this.navigateToHome = this.navigateToHome.bind(this);
	  this.navigatetodispatcHistory = this.navigatetodispatcHistory.bind(this);
	  this.navigatetoretailerlist = this.navigatetoretailerlist.bind(this);
	  this.navigatetocatalogue = this.navigatetocatalogue.bind(this);
	  this.navigateToAddClaim = this.navigateToAddClaim.bind(this);
	  this.navigatetofieldHistory = this.navigatetofieldHistory.bind(this);
	   this.navigatetoaddcustomer = this.navigatetoaddcustomer.bind(this);
	    this.navigatetotasklist = this.navigatetotasklist.bind(this);
	   
	  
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
 _logoutUser = async() => {
  console.log(this.props.navigation.navigate('Home'));
  this.props.navigation.closeDrawer()
}


navigatetotasklist(){
	this.props.navigation.closeDrawer()
	
	  this.props.navigation.navigate('ClaimDetail');
}

navigatetoaddcustomer(){
	this.props.navigation.closeDrawer()
	   
	  
	   //this.props.navigation.navigate('ClaimDetail');
	   this.props.navigation.navigate('AddCustomer');
}

navigatetofieldHistory(){
	this.props.navigation.closeDrawer()
	   
	  
	   //this.props.navigation.navigate('ClaimDetail');
	   this.props.navigation.navigate('FieldMapHistory');
}

navigateToAddClaim(){
	this.props.navigation.closeDrawer()
	   
	  
	   //this.props.navigation.navigate('ClaimDetail');
	   this.props.navigation.navigate('FieldMap');
	   
}

navigatetoretailerlist(){
	this.props.navigation.closeDrawer()
	   
	  
	   this.props.navigation.navigate('RetailerList');
	
}


navigatetocatalogue(){
	this.props.navigation.closeDrawer()
	
	
	FileSystem.downloadAsync(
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
  });
	
	   
	  	  //this.props.navigation.navigate('OrderHistoryRetailer')
	
}



navigatetodispatcHistory(){
	this.props.navigation.closeDrawer()
	   
	  
	   this.props.navigation.navigate('DispatchHistory')
	
}

		navigateToQrScanner(){
			
			this.props.navigation.closeDrawer()
	   
	  
	       this.props.navigation.navigate('QrCodeScanner')
		}



   navigatetoscreeen(){
	   this.props.navigation.closeDrawer()
	   
	  
	   this.props.navigation.navigate('Profile')
	   
	  
   }
   
   navigateToHome(){
	   this.props.navigation.closeDrawer()
   }
   
   navigatetoscreeenorderhist(){
	   this.props.navigation.closeDrawer()
	   
	  

       //this.props.navigation.navigate('OrderHistoryRetailer')
	   
	   this.props.navigation.navigate('OrderHistory')
   }
  
  
   navigatetotargetHistory(){
	   this.props.navigation.closeDrawer()
	   
	  
       //this.props.navigation.navigate('DispatchHistory')
	   
	   this.props.navigation.navigate('TargetHistory')
   }
   
   
    navigatetoFeedback(){
	   this.props.navigation.closeDrawer()
	   
	  

	   
	   this.props.navigation.navigate('Feedback')
   }
  
navigatetoaddorder(){
	this.props.navigation.closeDrawer()
	   
	  //this.props.navigation.navigate('')

	   
	   this.props.navigation.navigate('PlaceOrder')
}

render() {
	   const { navigation } = this.props
    return (
	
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
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetofieldHistory}>
				 	  <View style={st.mnuv}>
						   
						  <View style={{alignItems:'center',justifyContent:'center'}}>
						  
						   <Text style={st.mtxt}>{myConstClass.field_map_history}</Text>
						
						   </View>
				  </View>
			</TouchableOpacity>
			
			
				
			
			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetotargetHistory}>
				 	  <View style={st.mnuv}>
						   
						  <View style={{alignItems:'center',justifyContent:'center'}}>
						
						  <Text style={st.mtxt}>{myConstClass.target_history}</Text>
						 
						   </View>
				  </View>
			</TouchableOpacity>
			
			
			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoaddcustomer}>
				 	  <View style={st.mnuv}>
						   
						  <View style={{alignItems:'center',justifyContent:'center'}}>
						
						  <Text style={st.mtxt}>{myConstClass.add_customer_title}</Text>
						 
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
			 
		  <TouchableOpacity activeOpacity={.5} onPress={() => this._logoutUser()}>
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
	
    );
  }
}


DrawerMenu.defaultProps = {};

DrawerMenu.propTypes = {};

export default DrawerMenu;
