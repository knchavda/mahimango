	import React from 'react';
	import { StyleSheet, Text, View,Image,TouchableOpacity, ScrollView, BackHandler ,AsyncStorage, ToastAndroid  } from 'react-native';

import Loader from '../loader';
import {  Notifications } from 'expo';
import * as myAppConst from '../AppConstants';
import { StackActions, NavigationActions } from 'react-navigation';
import * as myConstClass from '../EnConstant';

	export default class TargetDetails extends React.Component {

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
			  showclaim: false,
			  targets :[],
			 user_role:'',

			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			//this.prddetails = this.prddetails.bind(this);
			this.navigatedetailpage = this.navigatedetailpage.bind(this);
			this.claimpoints = this.claimpoints.bind(this);
			this.claimpointsdummy = this.claimpointsdummy.bind(this);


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



	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                               this.getlevelhistory();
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


		claimpoints(){

			this.setState({isLoading:true})
	 let urllocal = myAppConst.BASE_URL+'sendclaim/'+this.state.userId
		 console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		if(responseJson.status == true){


			 ToastAndroid.showWithGravity(
										  responseJson.data,
										  ToastAndroid.SHORT,
										  ToastAndroid.CENTER,
										);
     this.handleBackButtonClick();
		}else{

			alert(responseJson.data);

		}
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });


}

		handleBackButtonClick() {

			if(this.state.comefromdata === 'distributor'){

	this.props.navigation.state.params.onSelect2('data')
    this.props.navigation.goBack(null);
			}else if(this.state.comefromdata === 'noti'){
			 this.props.navigation.goBack(null);
			}

			else


			{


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
	//this.props.navigation.closeDrawer();


    return true;
}

claimpointsdummy(){

	alert('You can only claim points if you have completed any level.')

}

renderViewMore(onPress){
      return(
        <Text onPress={onPress}>View more</Text>
      )
    }
    renderViewLess(onPress){
      return(
        <Text onPress={onPress}>View less</Text>
      )
    }

 getlevelhistory = async () => {

	this.setState({isLoading:true})
	 let urllocal = myAppConst.BASE_URL+'getallmintarget/'+this.state.userId
		 console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		if(responseJson.status == true){


			if(responseJson.targets.length>0){

			               this.setState ({targets: responseJson.targets}, function(){

                                         console.log('array data state', this.state.targets);
                                  }.bind(this));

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





  navigatedetailpage(index){
	  console.log(index);
	    console.log(this.state.Levels[index]);
	  this.props.navigation.navigate("TargetDetailsComplete", {
			name: "TargetDetailsComplete",


			data: this.state.Levels[index],

            });



  }



   prddetails(uniquer_id){
	   console.log('prodasa',this.state.products)
		 this.props.navigation.navigate("TargetDetailsNew", {
    name: "TargetDetailsNew",
    productdata:this.state.products,
     uniquer_id: uniquer_id,

  });

   }

   navigatetotermsconditions(data){

	    console.log('terms',data)
		 this.props.navigation.navigate("TermsConditions", {
    name: "ProductDetails",
    terms:data,


  });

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



								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18, paddingRight:5, fontFamily:'museo900-regular-webfont',  paddingTop: 5}}>{myConstClass.targetdetails}</Text>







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







				           {!this.state.noddata && this.state.targets.map((data, key) => (

						<TouchableOpacity activeOpacity={.5}  onPress = {this.prddetails.bind(this, data.uniquer_id) } style={{flex:1,alignItems:'flex-start',}}
                           key = {key}
						>
							 <View
								  style = {{flexDirection: 'row',

								  borderRadius:7, borderWidth: 1, borderColor: '#d3d3d3',


									shadowColor: '#e3e3e3',
									shadowOffset: { height: 3, width: 3 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,
									 marginTop:10,
									 marginLeft:7,
									 marginRight:7,



								  }}
								  >






								 <View
								      style = {{flexDirection: 'column', flex:1.5,

									  backgroundColor:'#e8e8e8',

									  justifyContent:'center',
									  flexDirection:'column',
									    borderBottomLeftRadius:8,
									   borderTopLeftRadius: 8,
									   paddingBottom:5
									  }}
								       >

									        <View style={{  alignItems:'center', marginTop:3}}>

											<Image
									  style = {{height:30, width:25, alignSelf:'center'}}
									 source={require('../../assets/trophy.png')}
								       />

											 <Text style={{ color:'#ff0000', fontSize: 13, marginTop:5,fontFamily:'museo900-regular-webfont', }}>{data.level == null ? 'N/A': data.level}</Text>
											 </View>




										 </View>



								  <View
								      style = {{flexDirection: 'column', flex:8.5,

									    borderRadius:8,
									  backgroundColor:'#ffffff',

									  flexDirection:'column',
									  }}
								       >

									   <View
									   style= {{  flexDirection:'row', marginTop:5, marginRight:3}}

									   >

											<View
											   style= {{  flexDirection:'row',alignSelf: 'flex-start' }}

											   >

												   <View

												   >
												   <Image
														  style = {{height:15, width:15, alignSelf:'center' , marginLeft:5}}
														 source={require('../../assets/badge.png')}
														/>
												   </View>

												  <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',   marginRight:5, marginLeft:5}}>{data.reward_header == null ? data.reward_header: data.reward_header}</Text>




											   </View>


													   <View
															  style = {{ marginLeft: 'auto', }}
																   >
																  <Image
													  style = {{height:30, width:30, alignSelf:'center' }}
													 source={{uri: data.reward_image}}
													/>
												   </View>


									   </View>

									    <View
									   style= {{  flexDirection:'row'}}

									   >

											<View
											   style= {{  flexDirection:'row',alignSelf: 'flex-start' }}

											   >

												   <View

												   >
												   <Image
														  style = {{height:15, width:15, alignSelf:'center', marginLeft:5 }}
														 source={require('../../assets/clndr.png')}
														/>
												   </View>




												  <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',   flex: 1, flexWrap: 'wrap', paddingBottom:5,marginLeft:5}}>{data.from_date}</Text>




											   </View>


									   </View>



									    <View
									   style= {{  flexDirection:'row'}}

									   >

											<View
											   style= {{  flexDirection:'row',alignSelf: 'flex-start' }}

											   >

												   <View

												   >
												   <Image
														  style = {{height:15, width:15, alignSelf:'center', marginLeft:5 }}
														 source={require('../../assets/clndr.png')}
														/>
												   </View>




												  <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',   flex: 1, flexWrap: 'wrap', paddingBottom:5,marginLeft:5}}>{data.to_date}</Text>




											   </View>


									   </View>

									    <View
									   style= {{  flexDirection:'row'}}

									   >

											<View
											   style= {{  flexDirection:'row',alignSelf: 'flex-start' }}

											   >

												   <View

												   >
												   <Image
														  style = {{height:15, width:15, alignSelf:'center', marginLeft:5 }}
														 source={require('../../assets/trophy.png')}
														/>
												   </View>




												  <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',   flex: 1, flexWrap: 'wrap', paddingBottom:5,marginLeft:5}}>{data.target_points} Points</Text>




											   </View>


									   </View>

									   <View
									   style= {{  flexDirection:'row'}}

									   >

											<View
											   style= {{  flexDirection:'row',alignSelf: 'flex-start' }}

											   >

												   <View

												   >
												   <Image
														  style = {{height:15, width:15, alignSelf:'center', marginLeft:5 }}
														 source={require('../../assets/description.png')}
														/>
												   </View>




												  <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',   flex: 1, flexWrap: 'wrap', paddingBottom:5,marginLeft:5}}>{data.reward_description.length>150?data.reward_description.substring(0,130):data.reward_description }</Text>




											   </View>


									   </View>



									   <TouchableOpacity activeOpacity={.5} onPress={this.navigatetotermsconditions.bind(this,data.terms_and_conditions) } >
										 <View
										  style={{marginLeft: 'auto', marginRight:7}}
										  >
										  <Text style={{ color:'#ba2123', fontSize: 9,  height:25,  fontFamily:'museo900-regular-webfont', }}>Terms and Conditions</Text>



										  </View>

							   </TouchableOpacity>







									   </View>






								 </View>


							</TouchableOpacity>
				           ))}




							 {false &&


							 <View

							 style = {{flexDirection:'row', alignItem:'center', justifyContent:'center'}}
							 >
							 <TouchableOpacity
							  style={styles.submit}
							  onPress={this.prddetails}
							  underlayColor='#ba2123'



							  >
								<Text style={styles.submitText}>{myConstClass.viewproddetails}</Text>
								</TouchableOpacity>

								{false &&
								 <TouchableOpacity
							  style={styles.submit}
							  onPress={this.claimpoints}
							  underlayColor='#ba2123'



							  >
								<Text style={styles.submitText}>{myConstClass.Update_claim}</Text>
								</TouchableOpacity>

								}



								</View>
							 }

							 {false &&

							 {/*<Text style = {{alignItem:'center', justifyContent:'center', paddingLeft:10, marginTop:10}}>You can claim points only if you have completed any of the above level.</Text>*/}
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
