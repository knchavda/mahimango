	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler , AsyncStorage,ToastAndroid } from 'react-native';
import { NavigationActions } from "react-navigation";
import Loader from '../loader';
import {  Notifications } from 'expo';
import * as myAppConst from '../AppConstants';

import * as myConstClass from '../EnConstant';
	export default class RetailerList extends React.Component {

		static navigationOptions = {
		title: '',
		 header: null,
	  };


	   constructor(props) {
		    super(props);
			this.arr = [],
		    this.state= {

			text:'',
			userId:'',
			userdataList:[],
			userdataListFilter:[],
			isLoading: false,
			user_role:'',
			noddata: false,
			comingfromdata :'no',
			pagenumber : 1,

			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.getDistributor = this.getDistributor.bind(this);
			this.handleSearchInput = this.handleSearchInput.bind(this);
			this.navigatetoaddcustomer = this.navigatetoaddcustomer.bind(this);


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
					   else if(notification.data.code == 8){

						  this.props.navigation.navigate('Notification')

					  }
					  else if(notification.data.code == 5){
						   if(notification.data.user_role == 5 || notification.data.user_role == 6 || notification.data.user_role == 4 ){
							  this.props.navigation.navigate('DispatchHistory')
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

			 try{
						  var comingfrom = this.props.navigation.state.params.coming_from;
						  console.log('comingfrom', comingfrom)
						  this.setState({comingfromdata: comingfrom})
					  }catch(error){
						  console.log('error', error)

					  }

    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);

	 AsyncStorage.getItem(myAppConst.USER_ROLE).then((value) => {



						  this.setState({user_role: value})

						  //alert(this.state.user_role);


					  }).done();


	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {




						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");


			              this.getDistributor();


                            }.bind(this));




					  }).done();


}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}

navigatetoaddcustomer(){


	 this.props.navigation.navigate("AddCustomerNew", {
					name: "RetailerList",

					coming_from: 'retailerlist',

					onSelect: this.onSelect,

				  });

}

   onSelect = data => {

	   this.arr = [];
	   this.setState({pagenumber: 0})
     this.getDistributor();

   };


		 detailPage(data){

			 if(this.state.user_role == '4'||this.state.user_role == '6' || this.state.user_role == '7' || this.state.user_role == '5'){

							 var obj = {'id':data.uid, 'name':data.full_name, 'ShopName': data.shop_name, 'Address': data.address,
							 'Mobile':data.contact_number, 'image':data.image,'gstNo':data.gstNo}

						 this.props.navigation.navigate("DetailRetailer", {
					name: "RetailerList",

					userobj:obj,

				  });
			 }

   }

		handleBackButtonClick() {

			if(this.state.comingfromdata != 'no'){
				this.props.navigation.state.params.onSelect1('dummy');
				this.props.navigation.goBack(null);

			}else{
				  this.props.navigation.goBack(null);
			}


	//this.props.navigation.closeDrawer();


    return true;
}


 getDistributor = async () => {
	this.setState({isLoading:true})
		let urllocal  = 'https://mypledgeapp.com/getallretailer/'+this.state.userId+'?page='+this.state.pagenumber;

		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		console.log("dfsd",responseJson);
		this.setState({isLoading:false})
		if(responseJson.status == true){

			if(responseJson.data.length > 0){

				this.setState({noddata: false})
				responseJson.data.map( (v,i)=>{


				if(v.shop_name != null){
					var objret = {'id':v.id,'uid':v.uid, 'full_name': v.full_name,'contact_number':v.contact_number, 'image': v.image, 'shop_name': v.shop_name,'gstNo':v.gst_number }

				  this.arr.push(objret);
				}else{
					var objret = {'id':v.id,'uid':v.uid, 'full_name': v.full_name,'contact_number':v.contact_number, 'image': v.image, 'shop_name': v.full_name,'gstNo':v.gst_number }

				  this.arr.push(objret);
				}



			});

				this.setState({userdataList: this.arr}, function(){

	      this.setState({userdataListFilter: this.arr}, function(){
	           //console.log('arr', this.arr)
			//console.log('arr1', this.state.userdataList)
			}.bind(this));

			}.bind(this));





			this.setState({total_pages: responseJson.total_pages})
			}else{

				 this.setState({noddata: true})
			}
			//this.onPhoneComplete()
		}else{

			 this.setState({noddata: true})
			alert('User is not Authorised')
		}
      console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	   this.setState({noddata: true})
	  this.setState({isLoading:false})
    });


};

handleSearchInput(e){
	console.log('type data',e)
    let text = e.toLowerCase()

    let fullList = this.state.userdataList;
    let filteredList = fullList.filter((item) => { // search from a full list, and not from a previous search results list
	if(item.shop_name == null){
		this.setState({
        userdataList: this.state.userdataListFilter,

      })

	  this.setState({
        noddata: false,

      })


		return;
	}

      if(item.shop_name.toLowerCase().match(text))
        return item;
    })
    if (!text || text === '') {
      this.setState({
        userdataList: this.state.userdataListFilter,

      })

	  this.setState({
        noddata: false,

      })
    } else if (!filteredList.length) {
     // set no data flag to true so as to render flatlist conditionally
      /*  this.setState({
         noData: true
       }) */

	   this.setState({
        userdataList: [],

      })
	    this.setState({
        noddata: true,

      })

    }
    else if (Array.isArray(filteredList)) {
      this.setState({

        userdataList: filteredList
      })

	  this.setState({
        noddata: false,

      })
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

								{this.state.user_role == '4' &&

								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18,  fontFamily:'museo900-regular-webfont',  paddingTop: 5, paddingRight:20}}>{myConstClass.assign_user_distributor}</Text>
								}

								{this.state.user_role == '5' &&

								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18,  fontFamily:'museo900-regular-webfont',  paddingTop: 5, paddingRight:20}}>{myConstClass.assign_user_cf}</Text>
								}

								{this.state.user_role == '6' &&

								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18,  fontFamily:'museo900-regular-webfont',  paddingTop: 5, paddingRight:20}}>{myConstClass.retailer_title}</Text>
								}


								{this.state.user_role == '7'  &&

								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18,  fontFamily:'museo900-regular-webfont',  paddingTop: 5, paddingRight:20}}>Salesmen</Text>
								}

								<TouchableOpacity activeOpacity={.5} onPress={this.navigatetoaddcustomer} style={{flex:1,alignItems:'flex-start', marginRight:7}}>
									<Image
									  style = {{height:25, width:25, marginLeft: 5, marginTop: 5, alignSelf:'center'}}
									 source={require('../../assets/add.png')}
								 />
								</TouchableOpacity>

						</View>



				</View>


				 <ScrollView contentContainerStyle={styles.contentContainer}

				 onScroll={event => {
					this.yOffset = event.nativeEvent.contentOffset.y
					console.log('y offset'+this.yOffset)
				  }}
				  onScrollEndDrag={event => {
					this.yOffset = event.nativeEvent.contentOffset.y


					if(this.yOffset >= 80){
					if(this.state.total_pages > this.state.pagenumber){

						var page = this.state.pagenumber;
						    page = page+1;
							console.log('page count'+ page);

							  this.setState ({pagenumber: page}, function(){

											 this.getDistributor()
											}.bind(this));



							}
					}

				  }}

				 >




				 {this.state.userdataListFilter.length > 0 &&
				 <View
				 style = {{width:'95%', height:60,
				   borderRadius:7,


					flexDirection:'column',



				 }}
				 >

				  <Text style={{ marginLeft: 5, textAlign:'left',color:'#808080', paddingLeft:10,fontSize: 14, fontFamily:'museo500-regular-webfont' }}>{myConstClass.retailer_search}</Text>

					<View
				 style = {{width:'100%',
				   borderRadius:7,
					borderWidth: 1,
					borderColor: '#dbdbdb',
					flexDirection:'row',
					marginTop:5,
					marginLeft:10


				 }}
				 >

				 {this.state.user_role == '4' &&

				   <TextInput
					  style={styles.inptextsearchstyle}
					  placeholder={myConstClass.retailer_search_placeholderstocker}
					  onChangeText={(text) => this.handleSearchInput(text)}
					  />
				 }

				 {this.state.user_role == '5' &&

				   <TextInput
					  style={styles.inptextsearchstyle}
					  placeholder={myConstClass.retailer_search_placeholdercf}
					  onChangeText={(text) => this.handleSearchInput(text)}
					  />
				 }

				 {this.state.user_role == '6' &&

				   <TextInput
					  style={styles.inptextsearchstyle}
					  placeholder={myConstClass.retailer_search_placeholder}
					  onChangeText={(text) => this.handleSearchInput(text)}
					  />
				 }




					<View
					style= {{flex:1.5,
					borderRadius:3,


					backgroundColor:'#ba2123',
					alignItems:'center',
					justifyContent:'center',
					}}
					>

				 <TouchableOpacity activeOpacity={.5}  style={{alignItems:'flex-start',}}>
									<Image
									  style = {{height:20, width:20,  alignSelf:'center'}}
									 source={require('../../assets/search2.png')}
								 />
						</TouchableOpacity>
				    </View>


                </View>





				 </View>
				  }

				 {this.state.noddata &&

					 <View
					 style = {{alignItems:'center', justifyContent:'center', height:200,  marginTop:5}}
					 >

					  <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 18,  height:25, marginTop: 70, fontFamily:'museo500-regular-webfont', textAlign:'center'}}>No result found</Text>

										 </View>
				 }



				   {!this.state.noddata && this.state.userdataList.map((data, key) => (

						<TouchableOpacity activeOpacity={.5} onPress={this.detailPage.bind(this, data)} style={{flex:1,alignItems:'flex-start',}}
                           key = {key}
						>
							 <View
								  style = {{flexDirection: 'row',

								  borderRadius:7, borderWidth: 1, borderColor: '#d3d3d3',
									paddingTop: 5,
									paddingBottom: 10,
									shadowColor: '#e3e3e3',
									shadowOffset: { height: 3, width: 3 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									//elevation: 3,
									marginTop:10,

								  }}
								  >

								  <View
								      style = {{ flex:1.7,


										  marginLeft:5,

										 justifyContent:'center'
									  }}
								       >

										<Image
									  style = {{height:55, width:55, alignSelf:'center' }}
									 source={{uri: data.image}}
								    />




								</View>



									 <View
								      style = {{flexDirection: 'column', flex:7.3,
                                      paddingLeft:3, paddingRight:3,

									   justifyContent:'center',

									  }}
								       >

											 <View
													 style = {{flexDirection: 'row',  marginTop:8, alignItems:'center', textAlign:'center' }}
															  >

														   <View
														  style = {{alignItems:'center', }}>
															<Image
																	style = {{height:15, width:15}}
																 source={require('../../assets/userimage.png')}
															 />
															 </View>
													<Text style={{color:'#000', fontSize: 12, marginLeft: 3, fontWeight:'600', fontFamily:'museo300-regular-webfont'}}> Retailer Name: </Text>
												   <Text style={{color:'#000', fontSize: 11,   fontFamily:'museo300-regular-webfont'}}> {data.full_name == null ? 'N/A': data.full_name}</Text>

										  </View>

								   <View
											 style = {{flexDirection: 'row',  marginTop:8, alignItems:'center', textAlign:'center' }}
													  >

												   <View
												  style = {{alignItems:'center', }}>
												  <Image
														  style = {{height:15, width:15}}
														 source={require('../../assets/ret_shop.png')}
													 />
													 </View>
													 <Text style={{color:'#000', marginLeft: 3, fontSize: 12, fontWeight:'600', fontFamily:'museo300-regular-webfont'}}> Shop Name: </Text>

									 { false &&
								           <Text style={{color:'#000', marginLeft:5 ,fontSize: 12,   fontFamily:'museo700-regular-webfont',   }}>{myConstClass.retailer_shop_name} </Text>
									 }

										   <Text style={{color:'#000', fontSize: 11,   flex: 1, flexWrap: 'wrap', fontFamily:'museo300-regular-webfont',   paddingRight:5}}> {data.shop_name == null ? data.full_name: data.shop_name}</Text>

								  </View>


								  <View
											 style = {{flexDirection: 'row',  marginTop:8,alignItems:'center', textAlign:'center' }}
													  >

												   <View
												  style = {{alignItems:'center', }}>
													<Image
 														 style = {{height:15, width:15}}
 														source={require('../../assets/ret_loc.png')}
 													/>
													 </View>
													 <Text style={{color:'#000', fontSize: 12, marginLeft: 3, fontWeight:'600', fontFamily:'museo300-regular-webfont'}}> Shop Address: </Text>
									 { false &&
								           <Text style={{color:'#000', flex: 1, flexWrap: 'wrap', marginLeft:5 ,fontSize: 12,   fontFamily:'museo700-regular-webfont',   }}>{myConstClass.shop_address} </Text>
									 }
										   <Text style={{color:'#000', flex: 1, flexWrap: 'wrap', fontSize: 11,   fontFamily:'museo300-regular-webfont',   paddingRight:5}}> {data.address == null ? 'N/A': data.address}</Text>

								  </View>


								  <View
											 style = {{flexDirection: 'row', marginTop:8, alignItems:'center', textAlign:'center' }}
													  >

												   <View
												  style = {{alignItems:'center', }}>
												  <Image
														  //style = {{height:20, width:18}}
														 source={require('../../assets/ret_phone.png')}
													 />
													 </View>
													 <Text style={{color:'#000', fontSize: 12, marginLeft: 7, fontWeight:'600', fontFamily:'museo300-regular-webfont'}}> Mobile Number: </Text>
									 { false &&
								           <Text style={{color:'#000', flex: 1, flexWrap: 'wrap', marginLeft:5 ,fontSize: 12,   fontFamily:'museo700-regular-webfont',   }}>{myConstClass.mobile_number} </Text>
									 }

										   <Text style={{color:'#000', flex: 1, flexWrap: 'wrap', fontSize: 11,   fontFamily:'museo300-regular-webfont',  paddingRight:5 }}> {data.contact_number== null ? 'N/A': data.contact_number} </Text>

								  </View>

								  <View
											 style = {{flexDirection: 'row', marginTop:8, alignItems:'center', textAlign:'center' }}
													  >

												   <View
												  style = {{alignItems:'center', }}>
												  <Image
														  style = {{height:17, width:14.5}}
														 source={require('../../assets/gst1.png')}
													 />
													 </View>
													 <Text style={{color:'#000', fontSize: 12, marginLeft: 7, fontWeight:'600', fontFamily:'museo300-regular-webfont'}}> GSTIN: </Text>
									 { false &&
								           <Text style={{color:'#000', flex: 1, flexWrap: 'wrap', marginLeft:5 ,fontSize: 12,   fontFamily:'museo700-regular-webfont',   }}>{myConstClass.no_gst} </Text>
									 }

										   <Text style={{color:'#000', flex: 1, flexWrap: 'wrap', fontSize: 11,   fontFamily:'museo300-regular-webfont',  paddingRight:5 }}> {data.gstNo== null ? 'N/A': data.gstNo} </Text>

								  </View>







								</View>
								{(this.state.user_role == '6' || this.state.user_role == '7' || this.state.user_role == '5' || this.state.user_role == '4') &&
								<View
								style = {{flex:0.8 ,alignSelf:'center', marginRight:7, flex:1,marginRight:7, alignItems:'flex-end', }}
								>
								 <Image
										  style = {{height:20, width:10}}
										 source={require('../../assets/arrow_red.png')}
									 />

								</View>
								 }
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
    paddingVertical: 20,
	paddingLeft:15,
	paddingRight:15,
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

  inptextsearchstyle:{
			backgroundColor:'#ffffff',

			paddingLeft:7,

			marginLeft:3,
			fontFamily:'museo300-regular-webfont',
			flex:8.5,

		},


  submitText:{
      color:'#fff',
      textAlign:'center',
  }
	});
