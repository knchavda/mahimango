	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, Keyboard,ScrollView, BackHandler, Dimensions,Platform,AsyncStorage, ToastAndroid,Alert  } from 'react-native';
import { NavigationActions } from "react-navigation";
import * as Permissions from 'expo-permissions';
import Constants from 'expo-constants';
import * as Location from 'expo-location';
import {  Notifications } from 'expo';
import MapView, { ProviderPropType, Marker, AnimatedRegion,Polyline } from 'react-native-maps';
import { Dropdown } from 'react-native-material-dropdown';
import * as myAppConst from '../AppConstants';
import * as myConstClass from '../EnConstant';
import Loader from '../loader';
import haversine from "haversine"
const screen = Dimensions.get('window');
const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;
const ASPECT_RATIO = screen.width / screen.height;
const LATITUDE = 30.7069;
const LONGITUDE = 76.6907;
const LATITUDE_DELTA = 0.0922;
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;
import TimerMixin from 'react-timer-mixin';
import geolib from 'geolib';
var polyline = require('@mapbox/polyline');
const timer = require('react-native-timer');

const GEOLOCATION_OPTIONS = { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 };



	export default class FieldMapHistory extends React.Component {

		static navigationOptions = {
		title: '',
		 header: null,
	  };


	   constructor(props) {
		    super(props);
			
		   this.state = {
			   year:'',
			   month:''
             };
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			//this.runbackgroundtask = this.runbackgroundtask.bind(this);
          }

		static navigationOptions = ({ navigation, screenProps }) => ({
                  //drawerLockMode: 'locked-closed'
});


componentWillMount() {
	
			const { navigation } = this.props;

   
		

    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);



	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                            // console.log("userId=="+value,this.state.userId+"")
							   //this.getalldata();
                            }.bind(this));


					  }).done();
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
	 

    //clearInterval(this.interval);
    //this.watchId.remove()

}
	handleBackButtonClick() {
			
    this.props.navigation.goBack(null);
	//this.props.navigation.closeDrawer();
	
	
    return true;
}
onGetData(){
	//this.setState({isLoading:false})
	
	 fetch('https://mypledgeapp.com/detailtrackmap_api?id='+this.state.userId+'&date='+this.state.month+'&year='+this.state.year, {
			method: 'GET',
			headers: new Headers({

					  'Accept': 'application/json',
                      'Content-Type': 'application/json',
			  }),
			})
			.then(async(response) => response.text())
			.then(async(response) => {
				
				console.log(JSON.parse(response));
				var data = JSON.parse(response);
				this.setState({data:data})
			})
}
renderRow(){
	var data  = this.state.data;
	if(data == '' || data == undefined || data == null){
		return(
		<View></View>
		)  
			
		}
		else{
			return data.data.map((d,i)=>{
				//var str = d.date;
				//var str2 = str.split(',');
				//var str3 = str2[0];
				//var str4 = str3.split(' ');
				//var date = str4[1]+'-'+this.state.month+'-'+str2[1].trim();
				//console.log(str2[1]);
				//console.log(date);
	return(
	<View 
	style={{flexDirection:'row',borderBottomWidth:1,paddingTop:16,paddingBottom:8,borderColor:'#d3d3d3'}}
	>
	 <View style={{flex:1,flexDirection:'row'}}>
	<Text style={{fontSize:15}}>{d.date} </Text>
	<Text style={{marginLeft:10,fontSize:15}}>Total kilometers is {d.total_km} km</Text>
	 </View>
	  <View style={{flex:0.3,alignItems:'flex-end'}}>
		  {d.total_km != 0 &&
		<TouchableOpacity style={{borderBottomWidth:1,borderColor:'#fab003'}} onPress={() => this.props.navigation.navigate('ViewMap',{url:d.url})}>
	       <Text style={{fontSize:14,color:'#fab003',fontWeight:'500'}}>VIEW </Text>
	   </TouchableOpacity>
		  }
	 
	</View>
	 </View>
	
)
			})
			}
	
}


dataList1(val,id){
	this.setState({month:id});
	
}
dataList(val){
	this.setState({year:val});
	
}
  


	  render() {
		  let data = [{
      value: '2017',
    }, {
      value: '2018',
    }, {
      value: '2019',
    }, {
      value: '2020',
    },{
      value: '2021',
    }, {
      value: '2022',
    }, {
      value: '2023',
    }, {
      value: '2024',
    },{
      value: '2025',
    }, {
      value: '2026',
    }, {
      value: '2027',
    }, {
      value: '2028',
    },
	{
      value: '2029',
    }, {
      value: '2030',
    }, {
      value: '2031',
    }, {
      value: '2032',
    },
	];
	 let data1 = [{
      id: '01',
	  value:'January'
    }, {
		 id: '02',
      value: 'February',
    }, {
      id: '03',
	  value: 'March',
    }, {
      id: '04',
	  value: 'April',
    },{
      id: '05',
	  value: 'May',
    }, {
      id: '06',
	  value: 'June',
    }, {
      id: '07',
	  value: 'July',
    }, {
      id: '08',
	  value: 'August',
    },{
      value: '09',
	  value: 'September',
    }, {
      id: '10',
	  value: 'October',
    }, {
      id: '11',
	  value: 'November',
    }, {
      id: '12',
	  value: 'December',
    },
	];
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
                               <Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18, paddingRight:5, fontFamily:'museo900-regular-webfont',  paddingTop: 5}}>{myConstClass.field_map_history}</Text>
                                  <TouchableOpacity activeOpacity={.5} onPress={this.handleRetailerClick} style={{flex:1,alignItems:'flex-start',}}>
									<Image
									  style = {{height:28, width:28, marginRight: 5, marginTop: 5, alignItems:'center'}}
									 source={require('../../assets/grp.png')}
								 />
								</TouchableOpacity>

						</View>



				</View>


				 <View
				 style= {styles.contentContainer}
				 >
				 <ScrollView>
				 <View style={{height:17}}></View>
				 <View style={styles.InputConatiner}>
				                    <Dropdown
									          label='Select Month' 
												baseColor={'#999999'}
												fontSize = {16}
												selectedItemColor={'#6a6a6a'}
												textColor={'#6a6a6a'}
												inputContainerStyle={{marginLeft:15,marginRight:15,paddingLeft:6}}
												 dropdownOffset={{ top: 12, left: 0 }}
												 //dropdownMargins={{ min: 8, max: 8 }}
												data={data1}
												onSubmitEditing ={Keyboard.dismiss}
												onChangeText = {(value, index, data1) =>this.dataList1(value,data1[index].id)}
											//	onChangeText = {(value, index, data) =>this.setState({val,data[index].ID})}
												//onFocus = {() => this.handlerFocus('nameInputDropFocus')}
											 />
											 </View>
											 <View style={{height:10}}></View>
				                   <View style={styles.InputConatiner}>
				                    <Dropdown
									          label='Select Year' 
												baseColor={'#999999'}
												fontSize = {16}
												selectedItemColor={'#6a6a6a'}
												textColor={'#6a6a6a'}
												inputContainerStyle={{marginLeft:15,marginRight:15,paddingLeft:6}}
												 dropdownOffset={{ top: 12, left: 0 }}
												 //dropdownMargins={{ min: 8, max: 8 }}
												data={data}
												onSubmitEditing ={Keyboard.dismiss}
												onChangeText = {(value, index, data) =>this.dataList(value)}
											//	onChangeText = {(value, index, data) =>this.setState({val,data[index].ID})}
												//onFocus = {() => this.handlerFocus('nameInputDropFocus')}
											 />
											 </View>
                               
											<View style={{height:10}}></View>
						<View style={{justifyContent:'center',alignItems:'flex-start'}}>
					        <TouchableOpacity style={styles.submit} onPress={() => this.onGetData()}>
							    <Text style={styles.submitText}>  Submit  </Text>
							    </TouchableOpacity>
						
						</View>
						<View style={{height:10}}></View>
						<View style={{paddingLeft:18,paddingRight:18,paddingTop:10,paddingBottom:10}}>
							{this.renderRow()}
						</View>
						 </ScrollView>
				

				      
		      </View>


				   
				   
				  

				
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


	flex:1

  },




		punchin:{
	 height:40,
	 width: 100,


    backgroundColor:'#76b729',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#76b729',
	alignItems:'center',
	justifyContent:'center',
	 shadowColor: '#e3e3e3',
						  shadowOffset: { height: 2, width: 2 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,

  },

  punchout:{
	 height:40,
	 width: 100,


    backgroundColor:'#c01214',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#c01214',
	alignItems:'center',
	justifyContent:'center',

	 shadowColor: '#e3e3e3',
						  shadowOffset: { height: 2, width: 2 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,

  },

  circle: {
    width: 30,
    height: 30,
    borderRadius: 30 / 2,
    backgroundColor: 'red',
},


circlegreen: {
    width: 30,
    height: 30,
    borderRadius: 30 / 2,
    backgroundColor: '#008000',
},

pinText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 20,
    marginBottom: 10,
},

  submit:{
	 //height:45,
	 //width:150,
    marginRight:10,
    marginLeft:10,
    marginTop:20,
    paddingTop:10,
    paddingBottom:10,
	paddingLeft:6,
	paddingRight:6,
    backgroundColor:'#ff0000',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#ff0000',
	alignSelf:'center',

  },
  submitText:{
      color:'#fff',
      textAlign:'center',
	  fontFamily:'museo700-regular-webfont'
  },
   InputConatiner:{
		 // flexDirection:'row',
      //flex:1,
		 // marginLeft:10,
		  //marginRight:10,
      //justifyContent:'center',
      //alignSelf:'center',
     // alignItems:'center',
      //borderBottomWidth:1,
     // borderColor:'#EAEAEA',
     marginLeft:5,
      marginRight:5,
	  marginTop:10


	  },
   input: {
        fontSize: 16,
        color: '#353535',
        paddingVertical: 11,
        paddingLeft:2,
	  //	textAlign:'center',
		width:width-40,
		//  fontFamily:'Roboto-Light',
      },
	});
