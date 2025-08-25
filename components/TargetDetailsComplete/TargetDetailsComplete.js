	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler ,AsyncStorage, ToastAndroid  } from 'react-native';
import { NavigationActions } from "react-navigation";
import Loader from '../loader';
import {  Notifications } from 'expo';
import * as myAppConst from '../AppConstants';
import ViewMoreText from 'react-native-view-more-text';
// import Moment from 'moment';
import * as myConstClass from '../EnConstant';

	export default class TargetDetailsComplete extends React.Component {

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
			  products:[],
			  Levels:[],
			  currendate:'',
			  isLoading: false,
			  noddata: false,
			  imagepath:'',
			  comefromdata:'no',
			  todate: '',
			  fromdate:'',
			  leveldata:{},


			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.prddetails = this.prddetails.bind(this);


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
		 var data = this.props.navigation.state.params.data;

			   console.log('prod data',data)
			  this.setState({leveldata: data})
	}catch(error){

	}



	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");

                            }.bind(this));


					  }).done();
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}


		handleBackButtonClick() {

			if(this.state.comefromdata === 'distributor'){

	this.props.navigation.state.params.onSelect2('data')
    this.props.navigation.goBack(null);
			}else{
				 this.props.navigation.goBack(null);
			}
	//this.props.navigation.closeDrawer();


    return true;
}

 getlevelhistory = async () => {

	this.setState({isLoading:true})
	 let urllocal = myAppConst.BASE_URL+'getalllevels/'+this.state.userId
		 console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		if(responseJson.status == true){


			if(responseJson.Products.length>0){

			               this.setState ({products: responseJson.Products}, function(){

                                         console.log('array data state', this.state.products);
                                  }.bind(this));

			}


			if(responseJson.levels.length>0){
			// Moment.locale('en');

			               this.setState ({Levels: responseJson.levels}, function(){

                                         //console.log('array data state', this.state.Levels);
                                  }.bind(this));


								  responseJson.levels.map((data,key)=>{




								                this.setState({todate:data.to_date})
												this.setState({fromdate:data.from_date})

								  })


			}


			//this.onPhoneComplete()
		}else{

			this.setState({noddata: true})

		}
      console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });


   };









   prddetails(){
	   console.log('prodasa',this.state.products)
		 this.props.navigation.navigate("ProductDetails", {
    name: "ProductDetails",
    productdata:this.state.products,

  });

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



								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18, paddingRight:5, fontFamily:'museo900-regular-webfont',  paddingTop: 5}}>{myConstClass.targetdetails}</Text>

								</View>



				</View>


		          <ScrollView contentContainerStyle={styles.contentContainer}>
		                  <View
							  style = {{height:120, width:120, alignSelf:'center',borderRadius: 60, overflow: 'hidden',borderColor:'#d3d3d3', borderWidth:0.5, marginTop:20}}
							 >

							  <Image
									  style = {{height:120, width:120, alignSelf:'center'}}
									 source={{uri:this.state.leveldata.reward_image}}
								 />

							 </View>



							           <View style={{  alignItems:'center', marginTop:20,

									   }}>

											<Image
									   style = {{height:30, width:25, alignSelf:'center'}}
									 source={require('../../assets/trophy.png')}
								       />

											 <Text style={{ color:'#ff0000', fontSize: 13, marginTop:5,fontFamily:'museo900-regular-webfont', }}>{this.state.leveldata.level == null ? 'N/A': this.state.leveldata.level}</Text>
											 </View>





										 <View
											   style= {{  flexDirection:'row',alignSelf: 'flex-start',marginTop:10 }}

											   >

												   <View

												   >
												   <Image
														  style = {{height:15, width:15, alignSelf:'center' , marginLeft:5}}
														 source={require('../../assets/badge.png')}
														/>
												   </View>

												  <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',   marginRight:5, marginLeft:5}}>{this.state.leveldata.reward_header == null ? "N/A": this.state.leveldata.reward_header}</Text>


											   </View>


											   <View
											   style= {{  flexDirection:'row',alignSelf: 'flex-start', marginTop:10  }}

											   >

												   <View

												   >
												   <Image
														  style = {{height:15, width:15, alignSelf:'center', marginLeft:5 }}
														 source={require('../../assets/description.png')}
														/>
												   </View>

												  <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',   flex: 1, flexWrap: 'wrap', paddingBottom:5,marginLeft:5}}>{this.state.leveldata.reward_description == null ? "N/A":this.state.leveldata.reward_description}</Text>




											   </View>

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


   track:{
	height:40,
	 width: 140,
	 flexDirection:'row',

    backgroundColor:'#e39d03',
   borderRadius:7,
    borderWidth: 1,
    borderColor: '#e39d03',
	alignItems:'center',
	justifyContent:'center',
	marginLeft:7,
	 shadowColor: '#e3e3e3',
						  shadowOffset: { height: 2, width: 2 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,

  },

  submit:{
	 height:45,
	 width:150,
    marginRight:10,
    marginLeft:10,
    marginTop:20,
    paddingTop:10,
    paddingBottom:10,
    backgroundColor:'#ba2123',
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
