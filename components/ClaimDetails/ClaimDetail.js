	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler,Dimensions,AsyncStorage   } from 'react-native';
import { StackActions, NavigationActions } from 'react-navigation';
import { TabView, TabBar, SceneMap,renderTabBar } from 'react-native-tab-view';
import ApprovedTab from '../ApprvedTab/ApprovedTab'
import PendingTab from '../PendingTab/PendingTab'
import {  Notifications } from 'expo';
import RejectedTab from '../RejectedTab/RejectedTab'
import * as myAppConst from '../AppConstants';

import * as myConstClass from '../EnConstant';
	export default class ClaimDetail extends React.Component {

		static navigationOptions = {
		title: '',
		 header: null,
		 user_role:'',
	  };
	  names = ['Approved', 'Pending', 'Rejected'];

	   constructor(props) {
		    super(props);
		    this.state= {
				index: 0,
				comefromdata:'no',
				routes: [
				  { key: 'first', title: 'Pending', navigation: this.props.navigation},
				  { key: 'second', title: 'Approved', navigation: this.props.navigation},
				],

			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
	   }

		static navigationOptions = ({ navigation, screenProps }) => ({
                  //drawerLockMode: 'locked-closed'
});


		/* _getLabelText = ({ scene }) => (

		{names.map(function(name, index){
                    return <Text style={styles.tablabel}>{this.state.routes.title}</Text>;
                  })}


  ); */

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

			 BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
			const { navigation } = this.props;

     this.focusListener = navigation.addListener("didFocus", () => {
       this._notificationSubscription = Notifications.addListener(this._handleNotification);
    });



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


    if(this.state.user_role == 4|| this.state.user_role == 5|| this.state.user_role == 6){
						  const resetAction = StackActions.reset({
											  index: 0,
											  actions: [NavigationActions.navigate({ routeName: 'Drawer1' })],
											});
											this.props.navigation.dispatch(resetAction);
					}else if(this.state.user_role == 7){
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


    return true;
}

	  render() {
		return (
		  <View style={styles.container}>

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



								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18, paddingRight:5, fontFamily:'museo900-regular-webfont',  paddingTop: 5}}>{myConstClass.claim_detail_title}</Text>

								{false &&
								<TouchableOpacity activeOpacity={.5} onPress={this.handleBackButtonClick} style={{flex:1,alignItems:'flex-start',}}>
									<Image
									  style = {{height:25, width:25, marginRight: 5, marginTop: 5, alignItems:'center'}}
									 source={require('../../assets/more.png')}
								 />
								</TouchableOpacity>
								}

						</View>





				</View>


				 <TabView
				          indicatorStyle={{ backgroundColor: 'blue', height: 2 }}
						  height= {15}
							navigationState={this.state}
							renderScene={SceneMap({
							  first: PendingTab,
							  second: ApprovedTab,
							})}
							onIndexChange={index => this.setState({ index })}
							//initialLayout={{ width: Dimensions.get('window').width }}
							useNativeDriver = {true}
                renderTabBar={(props) =>
                    <TabBar
                      {...props}

                      indicatorStyle={{ backgroundColor: '#ff0000' }}
                      style={{backgroundColor: "#ffffff", height: 50, color:'#d3d3d3'}}
                      renderIcon={this.renderIcon}

					  labelStyle = {{color:'#d3d3d3'}}
					  getLabelText={({ route }) => route.title}

                    />
                  }
						  />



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
   scene: {
    flex: 1,
  },


	});
