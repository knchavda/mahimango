	import React from 'react';
	import { StyleSheet, Text,Dimensions, View,Image,ImageBackground,TextInput,TouchableOpacity, TouchableHighlight,ScrollView,Modal,AsyncStorage, Animated,   } from 'react-native';
       import Icon from '../../assets/menu.png';

import * as myConstClass from '../EnConstant';
import * as myAppConst from '../AppConstants';
import Loader from '../loader';
import {  Notifications } from 'expo';
var SnapSlider = require('react-native-snap-slider');
//import ImageCarousel from 'react-native-image-carousel';
import Carousel from 'react-native-snap-carousel';
const horizontalMargin = 20;
const slideWidth = 280;

const sliderWidth = Dimensions.get('window').width;
const itemWidth = slideWidth + horizontalMargin * 2;
const itemHeight = 130;
const windowSize = Dimensions.get('window').width
const deviceWidth = windowSize -35;

	export default class HomeScreenNew extends React.Component {

		static navigationOptions = {
		title: '',
		 header: null,
	  };
	  scrollX = new Animated.Value(0)


	   constructor(props) {
		    super(props);
		    this.state= {
				count:'',

						   modalVisible: false,
						    imageurl :'http://',

						  userId:'',
						  adsArray:[],
						  newadsarray:[],
						  isLoading: false,
						  user_role:'',

						  sliderOptions: [

    ],
			defaultItem:2,


        target_level: '',
        completed_points: '',
        pending_points: '',
        total_points: '',
        completion_status: '',
        interval: '',
				msgdata:'',
              uniquerId:'',
			pendingpacks:[],
            widthdevice: deviceWidth,
			linecolor: '#f9af02',
           totalpoints: '',
          from_point:'',
			to_point:'',
			slideheight:285,

			}
			//this.order1 = this.order1.bind(this)
			this.order = this.order.bind(this)
			this.navigatenotification = this.navigatenotification.bind(this);
			this.qrcodenavigate = this.qrcodenavigate.bind(this);
			this.navigateProfile = this.navigateProfile.bind(this);
			this.navigatetonotification = this.navigatetonotification.bind(this);
			this.navigatetofeedback = this.navigatetofeedback.bind(this);
			this.dispatchhistory = this.dispatchhistory.bind(this);
			this.getAdsdata = this.getAdsdata.bind(this);
			this.getuserpoints = this.getuserpoints.bind(this);
			this.slidingComplete = this.slidingComplete.bind(this);
			this.trackOrders = this.trackOrders.bind(this);
	   }

	   _renderItem ({item, index}) {
        return (
		 <View
						 style= {{flexDirection:'column', paddingBottom:5, marginTop:7, marginLeft:15,alignItems:'center', justifyContent:'center' }}
						 >
						 {item.image !== null &&

                             <Image
							    style = {{height:100,borderRadius:4, width:355  }}
					       source={{uri: item.image}}
						  />
						 }

                       <Text style={{ marginTop:5,color: '#000',fontSize: 16, fontFamily:'museo500-regular-webfont', textAlign:'center', flexWrap:'wrap'}}>{item.description}</Text>

					        <View

							>

							</View>





					   </View>
        );
    }


		trackOrders ()
		{
			this.props.navigation.navigate('PendingOrders');
		}


navigatetotermsconditions (data) {
	this.props.navigation.navigate("TermsConditions", {
 name: "HomeScreenNew",
 terms:data,
});
}


	animatedot(){

		var index = this.state.activeSlide;
		 var oneimage = '../../assets/dot-light.png';
		 var twoimage = '../../assets/dot.png';
		if (index === undefined){

			index =0;
		}


		return(

		 <View
						 style= {{flexDirection:'row',  }}
						 >

		   {this.state.newadsarray.map((data,i)=>(



			  <View
			  key = {i}
			  >

			 {i == index &&
							       <View

											  >
									  <Image
								  style = {{height:8, width:8, alignSelf:'center', marginLeft:4, marginRight:4}}
								 source={require('../../assets/dot.png')}/>
									  </View>

			 }

			{ i != index &&
							<View

											  >
									  <Image
								  style = {{height:8, width:8, alignSelf:'center', marginLeft:4, marginRight:4}}
								 source={require('../../assets/dot-light.png')}/>
									  </View>
			}


			    </View>


	))}



		</View>

		);


	}



	_renderItem1 (sliderOptiondata) {

		//console.log('sliderOptiondata', sliderOptiondata)
		var width = deviceWidth/sliderOptiondata.length;
				//console.log('width',width )

				//this.setState({widthdevice: width})

				//console.log('width',this.state.widthdevice)
        return (
		 <View style={{
						 flexDirection:'row', marginTop: 7,

						 }}>

							 {sliderOptiondata.map((data,key)=>(



							  <TouchableHighlight  onPress={this.navigatetotargetdetailnew.bind(this, data.uniquer_id)}
							  key = {key}
							   underlayColor='#eae6da'
							  >
							 <View
							 key = {key}
							 >


								{
								<View
								   style = {{ width: width+5, flexDirection: 'row', marginTop:3, marginBottom:2 }}
								   >



								  <Text style={{marginLeft: 'auto',fontSize:11, fontWeight: 'bold', color:'#e39d03',flexWrap :'wrap'} }>{data.reward_header }</Text>
								 </View>
								}


								<View
								style= {{flexDirection:'row',   alignItems:'center', marginTop: 10, justifyContent:'center',   }}
								>


								{data.completion_status==0 &&  sliderOptiondata.length==1 &&
							      <View

								  >
								  <Image
							  style = {{height:8, width:8, alignSelf:'center'}}
							 source={require('../../assets/dot.png')}/>
								  </View>
								}


								{data.completion_status==1 &&

								<View
							  style={{
								borderBottomColor: data.completion_status==0?'#e39d03':this.state.linecolor,
								borderBottomWidth: 3,
								width: width
							  }}
							/>
								}


								{data.completion_status==0 &&

								<View
								style= {{flexDirection:'row'}}
								>
									<View
								  style={{
									borderBottomColor: data.completion_status==1?'#e39d03':this.state.linecolor,
									borderBottomWidth: 3,
									width: width*(data.completed_points/data.total_points),
									marginBottom:1,
								  }}
								/>

								{data.completion_status==1 &&
									  <View

									  >
									  <Image
								  style = {{height:8, width:8, alignSelf:'center'}}
								 source={require('../../assets/dot.png')}/>
									  </View>
									}

								<View
								  style={{
									borderBottomColor: data.completion_status==0?'#ba2123':this.state.linecolor,
									borderBottomWidth: 3,
									width:width*(data.pending_points/data.total_points),
									   marginBottom:1,
								  }}
								/>
							</View>

								}

								{
							      <View

								  >
								  <Image
							  style = {{height:8, width:8, alignSelf:'center'}}
							 source={require('../../assets/dot.png')}/>
								  </View>
								}


							</View>


							    <View
								   style = {{ width: width+5, flexDirection: 'row', marginTop:3, }}
								   >

								   { key == 0 &&
								   <Text style={{alignSelf: 'flex-start', fontSize:11,}}>0</Text>
								   }

								  <Text style={{marginLeft: 'auto',fontSize:11, }}>{data.total_points}</Text>
								 </View>
								</View>

							 </TouchableHighlight>

							 ))



							 }




						  </View>

        );
    }

		_renderTermsData() {
			return (
	 <View>
	{this.state.pendingpacks.map((data,key)=>(
				<TouchableHighlight key={key}
				onPress={this.navigatetotermsconditions.bind(this,this.state.pendingpacks[key].terms_condition) }>
						<View style={{ marginTop: 5,alignItems:'flex-end',justifyContent:'flex-end'}}>
						 <Text style={{color: '#ba2123', fontSize: 13, marginRight: 10, fontFamily:'museo500-regular-webfont'}}>T&C</Text>
						</View>
				</TouchableHighlight>)
			)
		}
		</View>
		)
		}



	   _handleNotification = (notification) => {


	try{

		//console.log('data android home', notification)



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


	   componentWillMount(){
	 const { navigation } = this.props;
     this.focusListener = navigation.addListener("didFocus", () => {
       this._notificationSubscription = Notifications.addListener(this._handleNotification);
    });


		  AsyncStorage.getItem(myAppConst.USER_ROLE).then((value) => {

						   this.setState ({user_role: value+""}, function(){
							this.getAdsdata();
                            }.bind(this));
					  }).done();

		 AsyncStorage.getItem(myAppConst.USER_IMAGE).then((value) => {


						  this.setState({imageurl:value})


					  }).done();


					  AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
							 // console.log('value',value)

                            // this.notificationGet();
                            this.getuserpoints();


                            }.bind(this));


					  }).done();

	 }
	  componentDidMount() {
		  setInterval( () => {
		         AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {
                   this.setState ({userId: value+""}, function(){

                             this.notificationGet();
                            }.bind(this));
                       }).done();
					      }, 500);
	  }
	async notificationGet(){
	  let urllocal = 'https://mypledgeapp.com/Shownototifications?user_id='+this.state.userId;
     return fetch(urllocal)
    .then(async(response) => response.json())
    .then(async(responseJson) => {
		//console.log(responseJson.count);
		this.setState({count:responseJson.count})
         })
	 }


		navigatetonotification(){
			this.props.navigation.navigate('Notification');
			this.setModalVisible(false)
		}

		navigatetofeedback(){

			this.props.navigation.navigate('Feedback')
			this.setModalVisible(false);
		}

		order(){
	    this.props.navigation.navigate('PlaceOrderDist')
	}

	dispatchhistory(){
		 this.props.navigation.navigate('PendingDispatchOrders')
	}

	order1(id){


	this.props.navigation.navigate("OrderDetails", {
    name: "HomeScreen",

	uniquer_id:id,
  });

	}

	navigatenotification(){

		 //this.setModalVisible(true)
		this.props.navigation.navigate('Notification');
	}

	qrcodenavigate(){

		//alert('In Progress!')
		this.props.navigation.navigate('QrCodeScanner');
	}

	navigateProfile(){

		//alert('In Progress!')
		this.props.navigation.navigate('ProfileRetailer');
	}



	getAdsdata(){
		this.setState({isLoading:true})

		  let urllocal = myAppConst.BASE_URL+'adsend/'+this.state.user_role;

		 //console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		 this.setState({isLoading:false})
		if(responseJson.success == 'true'){

			//console.log(responseJson)
			 let data = responseJson.data;


			 this.setState({adsArray: data})

			 var arry=[];

			 responseJson.data.map((data,key)=>{

				 arry.push(data.image);
				arry.push(data.image);


			 })

			// console.log('data', arry);

			 this.setState({newadsarray: responseJson.data})


		}else{
			alert('User is not Authorised')
		}
      //console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	   this.setState({isLoading:false})
    });

	}



	getuserpoints(){
		this.setState({isLoading:true})

		    let urllocal = myAppConst.BASE_URL+'getuserspoints/'+this.state.userId;

		 //console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		 this.setState({isLoading:false})
		if(responseJson.status == true){

			if(responseJson.data != null){
				this.setState({sliderOptions:responseJson.data})

				this.setState({pendingpacks:responseJson.pendingpacks})

				this.setState({slideheight:285})

				//console.log('data in array',this.state.sliderOptions )
			}



		}else{
			//alert(responseJson.data)
			this.setState({slideheight:70})
			this.setState({msgdata:responseJson.data})

		}
      //console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	   this.setState({isLoading:false})
    });

	}

	slidingComplete(itemSelected) {

    }


	navigatetotargetdetailnew(uniquer_id){


		 this.props.navigation.navigate("TargetDetailsNew", {
    name: "TargetDetailsNew",
    productdata:this.state.products,
     uniquer_id: uniquer_id,

  });
	}

	  render() {

  let position = Animated.divide(this.scrollX, sliderWidth);
		return (



			  <View style={styles.container}>


         <Loader
         loading={this.state.isLoading} />



				<View style={{flexDirection:'column',height: 90,backgroundColor:'#fab003',

				shadowColor: '#e3e3e3',
									shadowOffset: { height: 3, width: 3 },
									shadowOpacity: 0.5,
									shadowRadius: 1,
									elevation: 2,
				}}>
					<View style={{ flex:2}}>
				   </View>

				  <View  style={{flexDirection:'row', flex: 8, marginTop:15,


				  }}>
						  <TouchableOpacity activeOpacity={.5} onPress={() => this.props.navigation.openDrawer()} style={{flex:1,alignItems:'flex-start',


						  }}>
							<Image
							  style = {{height:32, width:32, marginLeft: 5, marginTop:12,alignSelf:'center'}}
							 source={require('../../assets/menu.png')}
						 />
						</TouchableOpacity>


						 <View  style={{flex: 7, flexDirection: 'row'}}>
						 <View style={{flex: 2, justifyContent:'center', alignItems: 'center'}}>
							</View>
							<TouchableHighlight onPress={this.navigateProfile}>
								 <View style={{flex: 3, justifyContent:'center', alignItems: 'center'}}>
									 <Image
											 style = {{height:50, width:50, borderRadius: 25, borderWidth: 1, borderColor: '#fab003', alignSelf:'center'}}
											source={{uri:this.state.imageurl}}
									 />
									</View>
							</TouchableHighlight>
							<View style={{flex: 2, justifyContent:'flex-end', alignItems: 'flex-end'}}>
								<TouchableHighlight style={{flex: 1,marginRight:7, marginTop:14}} onPress={this.qrcodenavigate}>
								   <Image
									  style = {{height:22, width:22, alignSelf:'center'}}
							          source={require('../../assets/qr.png')}
								  />
						    </TouchableHighlight>
							</View>
						 </View>





							 <TouchableHighlight style={{flex: 1,marginRight:7, marginTop:14}} onPress={this.navigatenotification}>
						   <Image
							  style = {{height:23, width:23,alignSelf:'center'}}
					       source={require('../../assets/more.png')}
						  />

						  </TouchableHighlight>
						  {this.state.count != 0 &&
							 <TouchableHighlight style={{borderWidth:0.5,position:'absolute',zIndex:1,
										  right:11,top:3,alignItems:'center',alignSelf:'center',justifyContent:'center',
										  height:20,width:20,borderRadius:16,borderColor:'#ba2123',backgroundColor:'#ba2123',
										  shadowColor: '#000000',
						               shadowOffset: { height: 1, width: 1 },
									  shadowOpacity: 1,
									  shadowRadius: 1,
									  elevation: 2,
										  }}
								onPress={this.navigatenotification}>
								<Text style={{fontSize:10,color:'#fff'}}>{this.state.count}</Text>
							</TouchableHighlight>
						  }


                     </View>
				</View>





				<ScrollView>
				<View style={{ flexDirection:'column', alignItems:'center', height: 150, justifyContent:'center', paddingTop:10, paddingBottom:10,
				borderRadius:1,
						borderWidth:1,
						borderColor: '#e3e3e3',
						shadowColor: '#e3e3e3',
						  shadowOffset: { height: 2, width: 2 },
									shadowOpacity: 0.5,
									shadowRadius: 0.5,
									elevation: 2,

				}}>


						<View style={{flex: 1, flexDirection:'row', alignItems:'center', justifyContent:'center', }}>
							<TouchableOpacity
							  style={styles.order}
							  onPress={this.order}
							  underlayColor='#ba2123'



							  >
								<Text style={styles.submitText}>{myConstClass.order}</Text>
								 <Image
								  style = {{height:10, width:14, marginLeft: 3}}
							   source={require('../../assets/arrow.png')}
							  />
					   </TouchableOpacity>

					   <TouchableOpacity
							  style={styles.dispatch}
							  onPress={this.dispatchhistory}
							  underlayColor='#ff0000'>
								<Text style={styles.submitText}>{myConstClass.dispatch}</Text>
								 <Image
								  style = {{height:10, width:14, marginLeft: 3}}
							   source={require('../../assets/arrow.png')}
							  />
					   </TouchableOpacity>

				   </View>

				  <View style={{flex: 1, flexDirection:'row', alignItems:'center', justifyContent:'center', }}>

				   <TouchableOpacity
							  style={styles.track}
							  onPress={this.trackOrders}
							  underlayColor='#ff0000'>
								<Text style={styles.submitText}>{myConstClass.track}</Text>
								 <Image
								  style = {{height:10, width:14, marginLeft: 3}}
							   source={require('../../assets/arrow.png')}
							  />
					   </TouchableOpacity>
							<TouchableOpacity
							  style={styles.qrcode}
							 onPress={this.qrcodenavigate}
							  underlayColor='#ff0000'>
								<Text style={styles.submitText}>{myConstClass.qrcode}</Text>
								 <Image
								  style = {{height:10, width:14, marginLeft: 3}}
							   source={require('../../assets/arrow.png')}
							  />
					   </TouchableOpacity>

				   </View>


				</View>



                        <ImageBackground
						 style={{

							 height: this.state.slideheight,
			width: '100%',
			alignItems:'center',


	    paddingTop:10,
		paddingBottom:10,

		borderRadius:5,
						borderWidth:1,
						borderColor: '#e3e3e3',
						shadowColor: '#e3e3e3',
						  shadowOffset: { height: 2, width: 2 },
									shadowOpacity: 0.5,
									shadowRadius: 0.5,
									elevation: 2,

						 }}
						  source={require('../../assets/bg.jpg')}
						>

						{ this.state.sliderOptions.length > 0 &&





						<View>
						<ScrollView horizontal={true}
						showsHorizontalScrollIndicator={false}
						pagingEnabled={true}
						onScroll={Animated.event(
						[{ nativeEvent: { contentOffset: { x: this.scrollX } } }]
					  )}
                       scrollEventThrottle={16}

						>


						   { !this.state.noddata && this.state.sliderOptions.map((data, key) => (
						     <View

							 key = {key}
							 style= {{marginLeft:0, marginRight:0}}
							 >



						{this.state.pendingpacks.length > 0 &&
						 <View style={{  alignItems:'center',justifyContent:'center', marginTop:10}}>
						  <TouchableHighlight

												 onPress={this.order1.bind(this, this.state.pendingpacks[0].uniquer_id)}
												  underlayColor='#ffffff'>





					   <Text style={{ color: '#ba2123',fontSize: 14, fontFamily:'museo500-regular-webfont'}}>{myConstClass.view_products}</Text>





					    </TouchableHighlight>

						</View>
						}


						{false &&
						        <View style={{ flexDirection:'row', alignItems:'center',justifyContent:'center', marginTop:10}}>


					   <Text style={{ color: '#000000',fontSize: 14, fontFamily:'museo500-regular-webfont'}}>{myConstClass.target_}</Text>
					  <Text style={{ color: '#ff0000', fontSize: 14,marginLeft: 3,fontFamily:'museo500-regular-webfont'}}>{this.state.pendingpacks[key].total_points} Points</Text>

					   </View>
						}


					   {this.state.pendingpacks.length > 0 &&
					   <View style={{ flexDirection:'row', alignItems:'center',justifyContent:'center', marginTop:10}}>
					    <Text style={{ color: '#000000',fontSize: 12,fontFamily:'museo500-regular-webfont'}}>Total Completed Points: {this.state.pendingpacks[key].completedpoints }</Text>

						</View>
					   }

					    <View style={{  flexDirection : 'row' , marginTop: 5, alignItems:'center',justifyContent:'center', marginTop:10}}>

					   {this._renderItem1(data)}




					   </View>


					   {this.state.pendingpacks.length > 0 &&
					   <View style={{ flexDirection:'row', alignItems:'center',justifyContent:'center', marginTop:5}}>

					   <Text style={{ color: '#000000',fontSize: 12,fontFamily:'museo500-regular-webfont'}}>{myConstClass.left_only}</Text>
					   <Text style={{ color: '#e19f03', fontSize: 12,marginLeft: 2, fontFamily:'museo500-regular-webfont'}}>{this.state.pendingpacks[key].pending_packs} Points</Text>
					   <Text style={{ color: '#000000', fontSize: 12,marginLeft: 2,fontFamily:'museo500-regular-webfont'}}>{myConstClass.month_left}</Text>
					  <Text style={{ color: '#000000', fontSize: 12,marginLeft: 2,fontFamily:'museo500-regular-webfont'}}>{this.state.pendingpacks[key].to_point}</Text>

					   </View>
					   }


					   {false &&
					   <View style={{  marginTop: 5,alignItems:'center',justifyContent:'center', marginTop:10}}>


					   <Text style={{ color: '#000', fontSize: 12,fontFamily:'museo500-regular-webfont'}}>{myConstClass.target}</Text>


					   </View>
					   }


						{data.length == 0 &&

							 <Text style={{ color: '#000000', fontSize: 15,fontFamily:'museo500-regular-webfont'}}>{this.state.msgdata}</Text>
						}


					   <View style={{ marginTop: 12,alignItems:'center',justifyContent:'center'}}>

							{data.length > 0 && this.state.pendingpacks.length > 0 &&
												  <TouchableHighlight
												  style={styles.order_now}
												 onPress={this.order}
												  underlayColor='#ba2123'>
													<Text style={styles.submitText_Now}>{myConstClass.order_now}</Text>
											   </TouchableHighlight>
							}




					   </View>
						 {this.state.pendingpacks.length > 0 &&
							 this._renderTermsData()
						 }
						 </View>

						 ))}




					   </ScrollView>



							<View
									   style = {{flexDirection:'row',  alignItems:'center', justifyContent:'center'}}

									   >
							{this.state.sliderOptions.map((_,i)=>{

							   let position = Animated.divide(this.scrollX, deviceWidth);
							       let opacity = position.interpolate({
              inputRange: [i - 1, i, i + 1], // each dot will need to have an opacity of 1 when position is equal to their index (i)
              outputRange: [0.3, 1, 0.3], // when position is not i, the opacity of the dot will animate to 0.3
              // inputRange: [i - 0.50000000001, i - 0.5, i, i + 0.5, i + 0.50000000001], // only when position is ever so slightly more than +/- 0.5 of a dot's index
              // outputRange: [0.3, 1, 1, 1, 0.3], // is when the opacity changes from 1 to 0.3
              extrapolate: 'clamp' // this will prevent the opacity of the dots from going outside of the outputRange (i.e. opacity will not be less than 0.3)
            });
            return (
              <Animated.View // we will animate the opacity of the dots so use Animated.View instead of View here
                key={i} // we will use i for the key because no two (or more) elements in an array will have the same index
                style={{ opacity, height: 8, width: 8, backgroundColor: '#f9b002', margin: 3, borderRadius: 5 }}
              />
            );

							})}
							</View>









					    </View>
						}


					    {this.state.sliderOptions.length == 0 &&

							 <Text style={{ color: '#000000', fontSize: 15,fontFamily:'museo500-regular-webfont'}}>{this.state.msgdata}</Text>
						}


					   </ImageBackground>








					 <View style={{ backgroundColor: '#ffffff',
						 }}>


						{this.state.newadsarray.length > 0 &&
						<View style={{
						 flexDirection:'column', marginTop: 7,


						  marginLeft:10,
						  marginRight:10,

						borderRadius:8,
						borderWidth:0.4,
						paddingTop:1,

						borderColor: '#e3e3e3',
						shadowColor: '#e3e3e3',
						  shadowOffset: { height: 2, width: 2 },
									shadowOpacity: 0.5,
									shadowRadius: 0.5,
									elevation: 0.6,


						 }}>





					     <Carousel

							  ref={(c) => { this._carousel = c; }}
							  data={this.state.newadsarray}
							 renderItem={this._renderItem}
							  sliderWidth={deviceWidth}
							  itemWidth={380}
							  itemHeight={190}
							    contentContainerCustomStyle={{  alignItems: 'center' }}
								enableSnap={true}
								inactiveSlideScale={1}
								inactiveSlideOpacity={1}
								 autoplay={true}
								autoplayDelay={1000}
								autoplayInterval={3000}
								 loop={true}

								 onSnapToItem={(index) => {this.setState({ activeSlide: index })



								 }

								 }
							>

							</Carousel>


							<View
							style = {{height:20 ,justifyContent:'center', width:'100%', alignItems:'center' }}
							>
							{this.animatedot()}
							</View>


							 </View>
						}



					   <View style={{
                   borderWidth:0.4,
				   borderRadius:6,
				    alignItems:'center',justifyContent:'center',
				   marginLeft:10,
				   marginRight:10,
				   marginTop:15,marginBottom:5,
				   borderColor: '#e3e3e3',
				   shadowColor: '#e3e3e3',
				   	shadowOffset: { height: 1, width: 1 },
					shadowOpacity: 1,
					shadowRadius: 0.5,
					elevation: 2,



						 }}>

					       <Image
							  style = {{height:170, width: 360}}
					       source={require('../../assets/banr3.png')}
						  />


					   </View>


					   <View style={{
						borderWidth:0.4,
				   borderRadius:6,
				    alignItems:'center',justifyContent:'center',
				   marginLeft:10,
				   marginRight:10,
				   marginTop:5,marginBottom:10,
				   borderColor: '#e3e3e3',
				   shadowColor: '#e3e3e3',
				   	shadowOffset: { height: 1, width: 1 },
					shadowOpacity: 1,
					shadowRadius: 0.5,
					elevation: 2,


						 }}>

					       <Image
							  style = {{height:170, width: 360}}
					       source={require('../../assets/banr2.png')}
						  />


					   </View>




				</View>
				</ScrollView>

			</View>





		);
	  }
	}
const styles = StyleSheet.create({
	  container: {
		flex: 10,
		flexDirection:'column',
		backgroundColor: '#fff',

	  },
backgroundImage: {
height: 260,
width: '100%',
alignItems:'center',
paddingTop:10,
paddingBottom:10,
borderRadius:5,
borderWidth:1,
borderColor: '#e3e3e3',
shadowColor: '#e3e3e3',
shadowOffset: { height: 2, width: 2 },
shadowOpacity: 0.5,
shadowRadius: 0.5,
elevation: 2,
},
order_now:{
	 height:35,
	 width: 100,
	 flexDirection:'row',

    backgroundColor:'#ba2123',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#ba2123',
	alignItems:'center',
	justifyContent:'center',
	shadowColor: '#e3e3e3',
						  shadowOffset: { height: 2, width: 2 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,

  },

		order:{
	 height:40,
	 width: 100,
	 flexDirection:'row',

    backgroundColor:'#ba2123',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#ba2123',
	alignItems:'center',
	justifyContent:'center',
	 shadowColor: '#e3e3e3',
						  shadowOffset: { height: 2, width: 2 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,

  },


   dispatch:{
	height:40,
	 width: 100,
	 flexDirection:'row',

    backgroundColor:'#2b0943',
   borderRadius:7,
    borderWidth: 1,
    borderColor: '#2b0943',
	alignItems:'center',
	justifyContent:'center',
	marginLeft:7,
	 shadowColor: '#e3e3e3',
						  shadowOffset: { height: 2, width: 2 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,

  },

  track:{
	height:40,
	 width: 100,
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


  qrcode:{

    backgroundColor:'#6db523',
    height:40,
	 width: 100,
	 flexDirection:'row',

   marginLeft:7,
   borderRadius:7,
    borderWidth: 1,
    borderColor: '#7abc30',
	alignItems:'center',
	justifyContent:'center',
	 shadowColor: '#e3e3e3',
						  shadowOffset: { height: 2, width: 2 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,

  },

  submitText:{
      color:'#fff',
      textAlign:'center',
	  fontSize:13,
	  fontFamily:'museo500-regular-webfont'
  },

   submitText_Now:{
      color:'#fff',
      textAlign:'center',
	  fontSize:10,
	  fontFamily:'museo700-regular-webfont'
  },

  verifycodeinput:{


	  flexDirection:'row',
	  marginTop:10,

	 alignSelf:'center',

	  borderRadius:7,


  },
   slide: {
        width: itemWidth,
        height: itemHeight,
        paddingHorizontal: horizontalMargin,
		marginLeft:10,
		marginRight:10,
		borderRadius:7,
						borderWidth:1,

						borderColor: '#e3e3e3',
						shadowColor: '#e3e3e3',
						  shadowOffset: { height: 2, width: 2 },
									shadowOpacity: 0.5,
									shadowRadius: 0.5,
									elevation: 2,
        // other styles for the item container
    },
    slideInnerContainer: {
        width: slideWidth,
        flex: 1,

		paddingTop:1,
						paddingBottom:5,
        // other styles for the inner container
    },
	snapsliderContainer: {

	  width:'90%',

    },
    snapslider: {
    },
    snapsliderItemWrapper: {
		//color:'#ff0000'
    },
    snapsliderItem: {
		fontSize:11,

    }

	});
