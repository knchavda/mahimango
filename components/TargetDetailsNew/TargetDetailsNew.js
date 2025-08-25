	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler ,AsyncStorage, ToastAndroid  } from 'react-native';
import { NavigationActions } from "react-navigation";
import Loader from '../loader';
import {  Notifications } from 'expo';
import * as myAppConst from '../AppConstants';
import ViewMoreText from 'react-native-view-more-text';
// import Moment from 'moment';
import * as myConstClass from '../EnConstant';

	export default class TargetDetailsNew extends React.Component {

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
			  uniqueid:'',


			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			//this.prddetails = this.prddetails.bind(this);
			//this.navigatedetailpage = this.navigatedetailpage.bind(this);
			this.claimpoints = this.claimpoints.bind(this);
			this.claimpointsdummy = this.claimpointsdummy.bind(this);
			this.prddetailsnew = this.prddetailsnew.bind(this);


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

	   var uniid =  this.props.navigation.state.params.uniquer_id;

	   this.setState({uniqueid: uniid})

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
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}

		claimpoints(){

			this.setState({isLoading:true})
	 let urllocal = myAppConst.BASE_URL+'sendclaim/'+this.state.userId+"?unique_id="+this.state.uniqueid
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
			}else{
				 this.props.navigation.goBack(null);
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
	 let urllocal = myAppConst.BASE_URL+'getalllevels/'+this.state.userId+"?uniqueid="+this.state.uniqueid
		 console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		if(responseJson.status == true){


			if(responseJson.Products.length>0){

			               this.setState ({products: responseJson.Products}, function(){

                                         console.log('array data state', this.state.Products);
                                  }.bind(this));

			}



			 if(responseJson.levels.length>0){
			// Moment.locale('en');

			               this.setState ({Levels: responseJson.levels}, function(){

                                         //console.log('array data state', this.state.Levels);
                                  }.bind(this));


								  responseJson.levels.map((data,key)=>{


											        if(data.completion_status == 1){
														this.setState({showclaim: true})
													}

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





  navigatedetailpage(index){
	  console.log(index);
	    console.log(this.state.Levels[index]);
	  this.props.navigation.navigate("TargetDetailsComplete", {
			name: "TargetDetailsComplete",


			data: this.state.Levels[index],

            });



  }



   prddetails(uniquer_id){
	   /* console.log('prodasa',this.state.products)
		 this.props.navigation.navigate("ProductDetails", {
    name: "ProductDetails",
    productdata:this.state.products,
     uniquer_id: uniquer_id,

  }); */

   }


   prddetailsnew(){
	   console.log('prodasa',this.state.products)
		 this.props.navigation.navigate("ProductDetails", {
    name: "ProductDetails",
    productdata:this.state.products,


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









					   {!this.state.noddata &&
					  <View
					  style={{flexDirection:'column',marginLeft: 10, marginTop:10, marginRight:10, alignItem:'center', justifyContent:'center'}}
					  >

							<View style={{flex: 1, flexDirection:'row', alignSelf: 'stretch'}}>
							  <View
							  style={{flex: 0.5, alignItem:'flex-start', justifyContent:'flex-start', alignItems: 'flex-start'}}
							  >
							  <Text style={{ color:'#565656', fontSize: 15,   fontFamily:'museo900-regular-webfont', textAlign:'center'}}>From:</Text>
							  <Text style={{ marginLeft:3,color:'#565656', fontSize: 14,  fontFamily:'museo500-regular-webfont', textAlign:'center'}}>{this.state.fromdate}</Text>
							  </View>


							  <View
							  style={{flex: 0.5, alignItem:'flex-end', justifyContent:'flex-end', alignItems: 'flex-end'}}
							  >
							  <Text style={{ color:'#565656', fontSize: 15,  fontFamily:'museo900-regular-webfont', textAlign:'center'}}>To:</Text>
							  <Text style={{ marginLeft:0,color:'#565656', fontSize: 14,   fontFamily:'museo500-regular-webfont', textAlign:'left'}}> {this.state.todate}</Text>
							  </View>
						</View>

							   <View
							  style={{flexDirection:'row',alignItem:'center', marginTop: 10, justifyContent:'center'}}
							  >
							  <Text style={{ color:'#565656', fontSize: 15,  fontFamily:'museo900-regular-webfont', textAlign:'center'}}>Achieved Point:</Text>
							  <Text style={{ marginLeft:3,color:'#565656', fontSize: 14,   fontFamily:'museo500-regular-webfont', textAlign:'center'}}> {this.state.Levels.length>0?this.state.Levels[this.state.Levels.length-1].completed_points:'N/A' }</Text>
							  </View>





					 </View>
					   }







				           {!this.state.noddata && this.state.Levels.map((data, key) => (

						<TouchableOpacity activeOpacity={.5}

                        onPress = {this.navigatedetailpage.bind(this, key) }
						style={{flex:1,alignItems:'flex-start',marginTop:5}}
                           key = {key}
						>
							 <View
								  style = {{flexDirection: 'row',

								  borderRadius:7, borderWidth: 1, borderColor: '#d3d3d3',


									shadowColor: '#e3e3e3',
									shadowOffset: { height: 1, width: 1 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 2,
									 marginTop:7,
									 marginLeft:7,
									 marginRight:7,
									 padding:5




								  }}
								  >




								 <View
									style = {{ flex:2.5, alignItem:'center', justifyContent:'center', marginLeft:3, }}
									>
													<Image
													  style = {{height:75, width:75, alignSelf:'center', borderRadius:9 }}
													 source={{uri: data.reward_image}}
													/>
												   </View>




								  <View
								      style = {{flexDirection: 'column', flex:8,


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
												  style = {{alignItems:'center', marginLeft:3}}>
												  <Text style={{color:'#000', fontSize: 15,   fontFamily:'museo500-regular-webfont',   paddingRight:3}}>{myConstClass.REWARD}</Text>
													 </View>

												  <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',   marginRight:5, marginLeft:5, marginTop:2}}>{data.reward_header == null ? data.reward_header: data.reward_header}</Text>




											   </View>





									   </View>


									    <View
									   style= {{  flexDirection:'row', marginTop:3}}

									   >

											<View
											   style= {{  flexDirection:'row',alignSelf: 'flex-start' }}

											   >

												    <View
												  style = {{alignItems:'center', marginLeft:3}}>
												  <Text style={{color:'#000', fontSize: 15,   fontFamily:'museo500-regular-webfont',   paddingRight:3}}>{myConstClass.COMP_POINTS}</Text>
													 </View>




												  <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',   flex: 1, flexWrap: 'wrap', paddingBottom:5,marginLeft:5,marginTop:2}}>{data.completed_points}</Text>




											   </View>


									   </View>


									   <View
									   style= {{  flexDirection:'row',marginTop:3}}

									   >

											<View
											   style= {{  flexDirection:'row',alignSelf: 'flex-start' }}

											   >

												  <View
												  style = {{alignItems:'center', marginLeft:3}}>
												  <Text style={{color:'#000', fontSize: 15,   fontFamily:'museo500-regular-webfont',   paddingRight:3}}>{myConstClass.TOTAL_POINTS}</Text>
													 </View>




												  <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',   flex: 1, flexWrap: 'wrap', paddingBottom:5,marginLeft:5,marginTop:2}}>{data.target_points} Total Points</Text>




											   </View>


									   </View>



									   <View
									   style= {{  flexDirection:'row'}}

									   >

											<View
											   style= {{  flexDirection:'row',alignSelf: 'flex-start', marginTop:3 }}

											   >


												  <View
												  style = {{alignItems:'center', marginLeft:3}}>
												  <Text style={{color:'#000', fontSize: 15,   fontFamily:'museo500-regular-webfont',   paddingRight:3}}>{myConstClass.DESC}</Text>
													 </View>




												  <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',   flex: 1, flexWrap: 'wrap', paddingBottom:5,marginLeft:5, marginTop:2}}>{data.reward_description.length>150?data.reward_description.substring(0,130):data.reward_description }</Text>




											   </View>


									   </View>



									   {data.completion_status == 1 &&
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
														 source={require('../../assets/delivered.png')}
														/>
												   </View>




												  <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',   flex: 1, flexWrap: 'wrap', paddingBottom:5,marginLeft:5}}>Completed</Text>




											   </View>


									   </View>
									   }



									    {data.completion_status == 0 &&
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
														 source={require('../../assets/pending.png')}
														/>
												   </View>




												  <Text style={{color:'#000', fontSize: 13,   fontFamily:'museo300-regular-webfont',   flex: 1, flexWrap: 'wrap', paddingBottom:5,marginLeft:5}}>Pending</Text>




											   </View>


									   </View>
									   }




										</View>




								 </View>


							</TouchableOpacity>
				           ))}




							 {!this.state.noddata &&


							 <View

							 style = {{flexDirection:'row', alignItem:'center', justifyContent:'center'}}
							 >
							 <TouchableOpacity
							  style={styles.submit}
							  onPress={this.prddetailsnew}
							  underlayColor='#ba2123'



							  >
								<Text style={styles.submitText}>{myConstClass.viewproddetails}</Text>
								</TouchableOpacity>

								{this.state.showclaim &&
								 <TouchableOpacity
							  style={styles.submit}
							  onPress={this.claimpoints}
							  underlayColor='#ba2123'



							  >
								<Text style={styles.submitText}>{myConstClass.Update_claim}</Text>
								</TouchableOpacity>

								}



								{!this.state.showclaim &&
								 <TouchableOpacity
							  style={styles.submit1}

							  underlayColor='#d3d3d3'



							  >
								<Text style={styles.submitText1}>{myConstClass.No_Update_claim}</Text>
								</TouchableOpacity>

								}



								</View>
							 }

							{/* {!this.state.showclaim  &&

							 <Text style = {{textAlign:'center', justifyContent:'center', paddingLeft:10, marginTop:5}}>You can claim points only if you have completed any of the above level.</Text>
						 } */}
            </ScrollView>

						{this.state.Levels.length>0 &&
							 <TouchableOpacity activeOpacity={.5} onPress={this.navigatetotermsconditions.bind(this,this.state.Levels[this.state.Levels.length-1].terms_and_conditions) } >
						<View
						 style={{flexDirection:'row',alignItem:'center', justifyContent:'center',marginTop:5}}
						 >
						 <Text style={{ color:'#ba2123', fontSize: 12,  height:30,  fontFamily:'museo900-regular-webfont', textAlign:'center'}}>Terms and Conditions</Text>



						 </View>

							</TouchableOpacity>
						 }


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
  },

  submit1:{
	 height:45,
	 width:150,
    marginRight:10,
    marginLeft:10,
    marginTop:20,
    paddingTop:10,
    paddingBottom:10,
    backgroundColor:'#d3d3d3',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#d3d3d3',
	alignSelf:'center',

  },
  submitText1:{
      color:'#ffffff',
      textAlign:'center',
  }


	});
