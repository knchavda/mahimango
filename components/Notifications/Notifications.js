	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler, AsyncStorage  } from 'react-native';
import {  Notifications } from 'expo';
import * as myConstClass from '../EnConstant';
import * as myAppConst from '../AppConstants';
import Loader from '../loader';
import { StackActions, NavigationActions } from 'react-navigation';

	export default class Notification extends React.Component {

		static navigationOptions = {
		title: '',
		 header: null,
	  };


	   constructor(props) {
		    super(props);
		    this.state= {
			user_role:'',
			userId:'',
			isLoading: false,
			allnotificationdata:[],
			noddata: true,

			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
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

	AsyncStorage.getItem(myAppConst.USER_ROLE).then((value) => {



						  this.setState({user_role: value})

						  //alert(this.state.user_role);


					  }).done();

					  AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState({userId: value})

						  //alert(this.state.user_role);
						  this.viewNotifications();
						       this.getNotifications();

					  }).done();



}
viewNotifications(){
	
let urllocal = 'https://mypledgeapp.com/Emptynototifications?user_id='+this.state.userId;

		 return fetch(urllocal)
    .then(async(response) => response.json())
    .then(async(responseJson) => {
		console.log(responseJson);
		})	
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}


		handleBackButtonClick() {



								var value = this.state.user_role;

									  if(value == 6 || value == 5 || value == 4){





													   const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'Drawer1' })],
								});
								this.props.navigation.dispatch(resetAction);





						  }
						  else if(value == 7){

							   const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'Drawer2' })],
								});
								this.props.navigation.dispatch(resetAction);


						  }else if(value == 8){

							  //this.props.navigation.navigate('HomeScreenSales');

							  	  const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'Drawer3' })],
								});
								this.props.navigation.dispatch(resetAction);

						  }




    return true;
}


		 detailPage(data){
	     //console.log('id',data)
			// alert(JSON.stringify(data));


		     if(data.code == 1){
                      this.props.navigation.navigate("TargetDetails", {
						coming_from: "noti",
                       });


					  } else if(data.code == 2){


						     this.props.navigation.navigate("ClaimDetail", {
						coming_from: "noti",


					  });

					  }
					   else if(data.code == 3){

						  if(data.role == 5 || data.role == 6 || data.role == 4 ){
								this.props.navigation.navigate("AddKaryanaStore", {
							 name: "OrderHistoryRetailer",
							 orderId:data.order_id,
							 storename: "",
							 notify:1
							 });

						   }else if(data.role == 7 ){
								 this.props.navigation.navigate("AddKaryanaStore", {
								name: "OrderHistoryRetailer",
								orderId:data.order_id,
								storename: "",
							    notify:1
								});
						  }else if(data.role == 8){
							  this.props.navigation.navigate('OrderHistorySales')
							     this.props.navigation.navigate("OrderHistorySales", {
						coming_from: "noti",


					  });

						  }


						  else{


					     this.props.navigation.navigate("DispatchHistory", {
						coming_from: "noti",


					  });

						  }


						  //this.props.navigation.navigate('OrderDetails')

					  }


					  else if(data.code == 5){
						   if(data.role == 5 || data.role == 6 || data.role == 4 ){

								 this.props.navigation.navigate("AddKaryanaStore", {
								name: "OrderHistoryRetailer",
								orderId:data.order_id,
								storename: "",
								notify:1
								});

						   }else if(data.role == 7 ){

								this.props.navigation.navigate("AddKaryanaStore", {
						    name: "OrderHistoryRetailer",
								orderId:data.order_id,
								storename: "",
								notify:1
						  	});

						  }else if(data.role == 8){


							     this.props.navigation.navigate("OrderHistorySales", {
						coming_from: "noti",


					  });

						  }


					  }


   }


		getNotifications(){
		this.setState({isLoading:true})

		  let urllocal = myAppConst.BASE_URL+'allNotifications/'+ this.state.userId;

		// console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		 this.setState({isLoading:false})
		if(responseJson.status == true){
			//alert(JSON.stringify(responseJson));
			console.log('notification data.......',responseJson)
			 let data = responseJson.data;

			 if(responseJson.data.length >0){
				 this.setState({noddata: false})

			 this.setState({allnotificationdata: data})
			 }else{

				 this.setState({noddata: true})
			 }



		}else{
			alert('User is not Authorised')
		}
      console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({noddata: true})
	   this.setState({isLoading:false})
    });

	}


renderRow(){
	var data  = this.state.allnotificationdata;
	if(data == undefined || data == null || data == ''){
		return(
		<View
		 style = {{alignItems:'center', justifyContent:'center', 
		 height:400}}
		>

		  <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656',
		  fontSize: 18,  height:25, marginTop: 70, fontFamily:'museo500-regular-webfont',
		  textAlign:'center'}}>No result found</Text>

		 </View>
		)
	}
	else{
		const values = data;
		var data1 = [];
		var data2 = [];
              for(var k in data){
	            if(data1.indexOf(data[k].date)>-1){
						let indxvalue = data1.indexOf(data[k].date);
						(data2[indxvalue].data).push(data[k]);
						
					}
					else{
						data1.push(data[k].date);
						let v =  {
							date:data[k].date,
							data:[data[k]]
						}
						data2.push(v);
						
					}

	
}
//console.log(data2);
		return data2.map((d,i)=>{
			var today = new Date();
			var dd = String(today.getDate()).padStart(2, '0');
			var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
			var yyyy = today.getFullYear();
            today = dd + '/' + mm + '/' + yyyy;
			//caluclation of yesterday date
			var date = new Date();
             date.setDate(date.getDate() - 1);
			var y_dd = String(date.getDate()).padStart(2, '0');
			var y_mm = String(date.getMonth() + 1).padStart(2, '0'); //January is 0!
			var y_yyyy = date.getFullYear();
			var yesterday = y_dd + '/' + y_mm + '/' + y_yyyy;
			
			return(
			   <View key = {i}>
				   {(today ==  d.date) &&
				      <View style={{borderWidth:0.5,backgroundColor:'#e9e9e9',padding:4,borderColor:'#e9e9e9',
					    marginBottom:12
					  }}>
                              <Text style={{fontFamily:'museo500-regular-webfont',
								   fontSize: 15,
								   textAlign:'center',
								   color:'#000',
								   flexWrap: 'wrap'}}>Today</Text>  
								   </View>
				   }
				   {(yesterday ==  d.date) &&
				   	<View style={{borderWidth:0.5,backgroundColor:'#e9e9e9',padding:4,borderColor:'#e9e9e9',
					  marginBottom:12
					  }}>
				    <Text style={{fontFamily:'museo500-regular-webfont',
								   fontSize: 15,
								   textAlign:'center',
								   color:'#000',flexWrap: 'wrap'}}>Yesterday</Text> 
				</View>								   
				   }
				    {(yesterday !=  d.date && today != d.date) &&
					   	<View style={{borderWidth:0.5,backgroundColor:'#e9e9e9',padding:4,borderColor:'#e9e9e9',
					  marginBottom:12
					  }}>
					 <Text style={{fontFamily:'museo500-regular-webfont',
								   fontSize: 15,
								   textAlign:'center',
								   color:'#000',flexWrap: 'wrap'}}>{d.date}</Text>   
                     </View>									   
				   }

				   {d.data.map((data, key) =>{

					  return (
				   <TouchableOpacity activeOpacity={.5} onPress={this.detailPage.bind(this, data)} 
				         style={{flex:1,alignItems:'flex-start',paddingLeft:15,
	                   paddingRight:15,}} key={key}>
                                <View
								  style = {{flexDirection: 'row',  marginLeft:10, marginRight:10,
                                     borderColor:'#d3d3d3',
                                     marginTop:12,
									 paddingBottom:6,
									borderBottomWidth:1

								  }}
								  >
                                     <View
								      style = {{flexDirection: 'column', flex:2.6,
                                      justifyContent:'center',
									  flexDirection:'column',

									  }}
								       >
									         <View
											  style= {{marginTop:5, marginBottom:5}}
											 >
											 <Image
												  style = {{height:60, width:60, borderRadius:10}}
												 source={{uri: data.image}}
								              />
									</View>
								</View>
                                      <View
								      style = {{flexDirection: 'column', flex:6.4,
                                       backgroundColor:'#ffffff',
                                          }}
								       >
                                   <Text style={{ color:'#585858', fontSize: 14, 
								   fontFamily:'museo500-regular-webfont',textAlign:'left' 
								   ,marginTop:7, flexWrap: 'wrap'}}> {data.body}</Text>
                                   </View>
								   <View><Text style={{fontFamily:'museo500-regular-webfont',
								   fontSize: 12,
								   marginTop:10,flexWrap: 'wrap'}}>  {data.time}</Text></View>
                              </View>
                      </TouchableOpacity>
				   )})}
			   </View>
			)
		})
	}
}
	  render() {
		return (
		  <View style={styles.container}>

		   <Loader
         loading={this.state.isLoading} />

		    <View style={{flexDirection:'column',height: 65,backgroundColor:'#fab003',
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
								  <TouchableOpacity activeOpacity={.5} onPress={this.handleBackButtonClick} style={{flex:1,alignItems:'flex-start', }}>
									<Image
									  style = {{height:25, width:25, marginLeft: 5, marginTop: 5, alignSelf:'center'}}
									 source={require('../../assets/back.png')}
								 />
								</TouchableOpacity>



								<Text style={{flex:9, textAlign:'center', color:'#000000', fontSize: 18, paddingRight:5,fontFamily:'museo900-regular-webfont' , paddingTop: 5}}>{myConstClass.notification_title}</Text>
						</View>

				</View>


				 <ScrollView contentContainerStyle={styles.contentContainer}>
					 {this.renderRow()}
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
    //paddingVertical: 10,
	//paddingLeft:15,
	//paddingRight:15,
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
