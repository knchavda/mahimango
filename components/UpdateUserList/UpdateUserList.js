	import React from 'react';
	import { StyleSheet, Text, View,Image,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler ,AsyncStorage, ToastAndroid  } from 'react-native';
import Loader from '../loader';
import CheckBox from 'react-native-check-box'
import * as myAppConst from '../AppConstants';
import * as myConstClass from '../EnConstant';
import {  Notifications } from 'expo';
	export default class UpdateUserList extends React.Component {

		static navigationOptions = {
		title: '',
		 header: null,
	  };
	  constructor(props) {
		    super(props);
			 this.arr = [],
		    this.state= {
			userId:'',
           retailerId:'',
           noddata: false,
		   dataRetailerList:[],
		   isLoading: false,
           user_role:''
				 }
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.getData = this.getData.bind(this);
			this.selection = this.selection.bind(this);
			this.updateretailer = this.updateretailer.bind(this);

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

	 AsyncStorage.getItem(myAppConst.USER_ROLE).then((value) => {



						  this.setState({user_role: value})




					  }).done();



	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {


						  var retId = this.props.navigation.state.params.retid;

						  this.setState ({retailerId: retId+""}, function(){
			                  //alert(this.state.full_code+"");

							    console.log('userdata', retId)

                            }.bind(this));



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");

							    console.log('userdata', value)
                               this.getData();
                            }.bind(this));


					  }).done();
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}


		handleBackButtonClick() {


				 this.props.navigation.goBack(null);

    return true;
}

updateretailer(){
	if(this.state.user_role == '4' || this.state.user_role == '5'){
		 var salesId = null
		   this.state.dataRetailerList.map((data, key) => {

	             if(data.check == true){



					 salesId = data.uid;
				 }

	         })
             if(salesId == null){
		         alert('please check salesmen');
		         return;
	           }
	       this.setState({isWebServiceCall:true})
	       let formData = new FormData();
	       formData.append('retailer_id',  this.state.retailerId);
	       formData.append('salesman_id', salesId+"");
	  console.log(formData);
     return fetch('https://mypledgeapp.com/salesmanchange',{
			  method: 'POST',
			  headers : {
			'Accept': 'application/json',

			 'Content-Type': 'multipart/form-data',
			},
      body: formData,
     }).then((response) => response.json())
    .then((responseJson) => {
	  this.setState({isLoading:false})
	  console.log("response image ====", responseJson)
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
				   this.handleBackButtonClick()
			}else{
				 alert(responseJson.message);
			}
		  }).catch(err => {
			console.log(err)
			 this.setState({isLoading:false})
			alert(err);
	  }) ;
	}
	else if(this.state.user_role == '6'){
		   var salesId = null
		   this.state.dataRetailerList.map((data, key) => {

	             if(data.check == true){



					 salesId = data.uid;
				 }
				 })
	 if(salesId == null){

		 alert('please check salesmen');
		 return;
	 }

	 console.log(salesId)

	 //this.setState({isLoading:true})
	   this.setState({isWebServiceCall:true})
	   let formData = new FormData();
	  formData.append('retailer_id',  this.state.retailerId);
	  formData.append('salesman_id', salesId+"");
	  console.log(formData);
 return fetch('https://mypledgeapp.com/salesmanchange',{
  method: 'POST',
  headers : {
'Accept': 'application/json',

 'Content-Type': 'multipart/form-data',
},
  body: formData,
  }).then((response) => response.json())
    .then((responseJson) => {
	  this.setState({isLoading:false})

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
			   this.handleBackButtonClick()
		}else{
			 alert(responseJson.message);
		}
  }).catch(err => {
    console.log(err)
	 this.setState({isLoading:false})
    alert(err);
	}) ;
  }
}
getData = async () => {
	this.setState({isLoading:true})
	console.log(this.state.retailerId+'------------'+this.state.userId)
	 let urllocal = 'https://mypledgeapp.com/getallsalesmans/'+this.state.userId+"?rid="+this.state.retailerId
     return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		console.log('valu=',responseJson);
		this.setState({isLoading:false})
		if(responseJson.success == true){
			if(responseJson.data.length>0){
			this.setState({noddata: false})
			this.setState ({dataRetailerList: responseJson.data}, function(){

                                         console.log('array data state', this.state.dataRetailerList);
                                  }.bind(this));
			}else{
				this.setState({noddata: true})
			}
			//this.onPhoneComplete()
		}else{
			this.setState({noddata: true})
			//alert('No salesman found')
		}
      //console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });
};
selection(datanew){
	     console.log('id=',datanew);
		 var arr = [];
		 this.state.dataRetailerList.map((data, key) => {
		      var obj ;
			  if(this.state.user_role == '5' || this.state.user_role == '4'){
				 /* if(datanew.uid == data.uid){

				  if(datanew.check == false ){
				  obj = {
						'uid': data.uid,
						'full_name': data.full_name,
						'contact_number': data.contact_number,
						'dob': data.dob,
						'image': data.image,
						'check': true
					}
				  }else{
					 obj = {
						'uid': data.uid,
						'full_name': data.full_name,
						'contact_number': data.contact_number,
						'dob': data.dob,
						'image': data.image,
						'check': false
					}

				  }
				}else{

				  obj = {
						'uid': data.uid,
						'full_name': data.full_name,
						'contact_number': data.contact_number,
						'dob': data.dob,
						'image': data.image,
						'check': data.check
					}
				}
			  arr.push(obj); */
			  // common for all case
			  if(datanew.uid == data.uid){

				  if(datanew.check == false ){
				  obj = {
						'uid': data.uid,
						'full_name': data.full_name,
						'contact_number': data.contact_number,
						'dob': data.dob,
						'image': data.image,
						'check': true
					}
				  }else{
					 obj = {
						'uid': data.uid,
						'full_name': data.full_name,
						'contact_number': data.contact_number,
						'dob': data.dob,
						'image': data.image,
						'check': false
					}

				  }
			  }else{

				  obj = {
						'uid': data.uid,
						'full_name': data.full_name,
						'contact_number': data.contact_number,
						'dob': data.dob,
						'image': data.image,
						'check': false
					}
			}
           arr.push(obj);
           }
		   else if(this.state.user_role == '6'){
				  if(datanew.uid == data.uid){
				  if(datanew.check == false ){
				  obj = {
						'uid': data.uid,
						'full_name': data.full_name,
						'contact_number': data.contact_number,
						'dob': data.dob,
						'image': data.image,
						'check': true
					}
				  }else{
					 obj = {
						'uid': data.uid,
						'full_name': data.full_name,
						'contact_number': data.contact_number,
						'dob': data.dob,
						'image': data.image,
						'check': false
					}

				  }


			  }else{

				  obj = {
						'uid': data.uid,
						'full_name': data.full_name,
						'contact_number': data.contact_number,
						'dob': data.dob,
						'image': data.image,
						'check': false
					}


			  }
            arr.push(obj);
			}
			});
		 console.log('arrnew', arr)
		 if(arr.length>0){

			 this.setState({dataRetailerList: arr})
		 }
	}
detailPage(){
	     console.log('ids',this.state.isChecked)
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
			   <View style={{ flex:2}}>
				   </View>
						 <View style={{ flex:8, flexDirection:'row', marginTop:15}}>
								  <TouchableOpacity activeOpacity={.5} onPress={this.handleBackButtonClick} style={{flex:1,alignItems:'flex-start',}}>
									<Image
									  style = {{height:25, width:25, marginLeft: 5, marginTop: 5, alignSelf:'center'}}
									 source={require('../../assets/back.png')}
								 />
								</TouchableOpacity>
							<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18, paddingRight:20, fontFamily:'museo900-regular-webfont',  paddingTop: 5}}>{myConstClass.all_salesman}</Text>
						</View>
				</View>
		            <ScrollView contentContainerStyle={styles.contentContainer}>

				 {this.state.noddata &&
					 <View
					 style = {{alignItems:'center', justifyContent:'center', height:400}}
					 >
					  <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 18,  height:25, marginTop: 70, fontFamily:'museo500-regular-webfont', textAlign:'center'}}>No result found</Text>
					 </View>
				 }
				 { !this.state.noddata &&     this.state.dataRetailerList.map((data, key) => (
							  <TouchableOpacity activeOpacity={.5} onPress={this.detailPage()} style={{flex:1,alignItems:'flex-start',}} key = {key} >
								 <View
									  style = {{flexDirection: 'row',height:50,  marginLeft:20, marginRight:20,

									     borderRadius:10, borderWidth: 1, borderColor: '#d3d3d3',
									    shadowColor: '#000',
										shadowOffset: { height: 1, width: 1 },
										shadowOpacity: 2,
										shadowRadius: 1,
										elevation: -1,
										marginTop:12}}>
									<View
									style = {{  flex:2,
									  alignItems:'center', justifyContent:'center',
									  }}
									>
									<CheckBox
											onClick={()=> this.selection(data)}
											isChecked={data.check}

										/>
									</View>
									<View
									style = {{  flex:8
									  , alignItems:'center', justifyContent:'center',
									  }}
									>
								<Text style={{ textAlign:'center', color:'#000000', fontSize: 14, fontFamily:'museo700-regular-webfont', paddingRight:10}}>{data.full_name.charAt(0).toUpperCase() + data.full_name.slice(1)}</Text>
								<Text style={{ textAlign:'center', color:'#000000', fontSize: 14, fontFamily:'museo700-regular-webfont', paddingRight:10}}>{data.contact_number.charAt(0).toUpperCase() + data.contact_number.slice(1)}</Text>

									</View>


								</View>
						</TouchableOpacity>
					))}
					{!this.state.noddata  &&
					<TouchableHighlight
							  style={styles.submit}

							  onPress={this.updateretailer}
							  underlayColor='#ff0000'>
								<Text style={styles.submitText}>{myConstClass.detail_retailer_btn}</Text>
				           </TouchableHighlight>

					}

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
paddingTop:12,paddingBottom:12,paddingLeft:14,paddingRight:14,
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
	});
