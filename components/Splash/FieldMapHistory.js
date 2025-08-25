	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler, Dimensions,Platform  } from 'react-native';
import { NavigationActions } from "react-navigation";
import * as Permissions from 'expo-permissions';
import Constants from 'expo-constants';
import * as Location from 'expo-location'
import MapView, { ProviderPropType, Marker, AnimatedRegion } from 'react-native-maps';

import * as myConstClass from '../EnConstant';

import haversine from "haversine"
const screen = Dimensions.get('window');

const ASPECT_RATIO = screen.width / screen.height;
const LATITUDE = 37.78825;
const LONGITUDE = -122.4324;
const LATITUDE_DELTA = 0.0922;
const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;
	export default class FieldMapHistory extends React.Component {
		
		static navigationOptions = {
		title: '',
		 header: null,
	  };
	  
	  
	   constructor(props) {
		    super(props);
			 watchId = (null: ?number)
		    this.state= { 
			location: null,
           errorMessage: null,
		   lat: LATITUDE,
		   longt:LONGITUDE,
		   
		   prevlat: '',
		   prevlang:'',
		   recentlat:'',
		   recentlang:'',
		   
		   
		   coordinate: new AnimatedRegion({
        latitude: LATITUDE,
        longitude: LONGITUDE,
}),
		
		
			              
			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.punchIn = this.punchIn.bind(this);
			this.calcDistance = this.calcDistance.bind(this);
			
	   }
	 
		static navigationOptions = ({ navigation, screenProps }) => ({
                  //drawerLockMode: 'locked-closed'
});
		
		
		 
		 
		 punchIn(){
			alert('sasasasasa')
			
			Permissions.askAsync(Permissions.LOCATION)
    .then( response => {
      if(response.status === 'granted') {
        console.log('Starting watchPositionAsync')
        this.watchId =  Location.watchPositionAsync({
          enableHighAccuracy: true,
          distanceInterval: 1000,
          timeInterval: 200000
        }, newLoc => {
          if(newLoc.timestamp ) {
            
            //alert(newLoc.coords.latitude+ " watch id "+ this.watchId );
			
			const { coordinate } = this.state;
    const newCoordinate = {
      latitude: newLoc.coords.latitude,
      longitude: newLoc.coords.longitude,
    };

	
	
	
    if (Platform.OS === 'android') {
      if (this.marker) {
       
		coordinate.timing(newCoordinate).start();
      }
    } else {
      coordinate.timing(newCoordinate).start();
    }
	
	
	
			
			
			
			
			this.setState({lat:newLoc.coords.latitude}, function(){
				if(this.state.prevlat == ''){
					
					this.setState({prevlat:newLoc.coords.latitude}, function(){
						}.bind(this));
							
							}else{
								
								this.setState({recentlat:newLoc.coords.latitude}, function(){
						             }.bind(this));
								
							}
				
			}.bind(this));
			
			this.setState({longt:newLoc.coords.longitude}, function(){
				
				if(this.state.prevlang == ''){
					
					this.setState({prevlang:newLoc.coords.longitude}, function(){
						}.bind(this));
							
							}else{
								this.setState({recentlang:newLoc.coords.longitude}, function(){
						               
									          
									   
									   }.bind(this));
							}
				
			}.bind(this));
			
			
			
			
			
			//this.animate();
           
          } else {
            console.log('ignored newLoc')
          }
        })
      } else {
        console.log('Error in getLocationAsync: Permission to access location was denied')
      }
    })
    .catch( error => console.log('Error in componentWillMount: ', error.message))
.done()
		}
		 
		
		
		componentWillMount() {
			
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
	
	
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
	
   
    //this.watchId.remove()

}
		
		getMapRegion = () => ({
  latitude: this.state.lat,
  longitude: this.state.longt,
  latitudeDelta: LATITUDE_DELTA,
  longitudeDelta: LONGITUDE_DELTA
});
		
		
		handleBackButtonClick() {
			
    this.props.navigation.goBack(null);
	//this.props.navigation.closeDrawer();
	
	
    return true;
}


calcDistance = newLatLng => {
  const { prevLatLng } = this.state;
  return haversine(prevLatLng, newLatLng) || 0;
};
 

		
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
								
								

								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18, paddingRight:5, fontFamily:'museo900-regular-webfont',  paddingTop: 5}}>{myConstClass.field_map_history}</Text>
								
								<TouchableOpacity activeOpacity={.5} onPress={this.handleBackButtonClick} style={{flex:1,alignItems:'flex-start',}}>
									<Image
									  style = {{height:25, width:25, marginRight: 5, marginTop: 5, alignItems:'center'}}
									 source={require('../../assets/calender_new.png')}
								 />
								</TouchableOpacity>	
								
						</View>
						
						
						
				</View>
				
				
				 <View
				 style= {styles.contentContainer}
				 >
				 
				
				 <Text style={{textAlign:'center', color:'#525252',fontSize:14,fontFamily:'museo700-regular-webfont', marginBottom:20 }}>25 December 2018</Text>
				 
				       <View style={{flex: 1, flexDirection:'row', alignItems:'center', justifyContent:'center',marginTop:20}}>
							
							
							<View
							style = {{flexDirection:'column', alignItems:'center', justifyContent :'center', marginRight:10, width:100,
							
   
							height:80,
							}}
							>
							
							<TouchableOpacity
							  style={styles.punchin}
							  onPress={this.punchIn}
							  underlayColor='#ba2123'
							 
							  
							  
							  >
								<Text style={styles.submitText}>{myConstClass.field_map_punchin}</Text>
								
					   </TouchableOpacity>
					   <Text style={{textAlign:'center', color:'#525252', marginTop:7, fontSize:11,fontFamily:'museo300-regular-webfont'}}>10.30 am</Text>
					   
					   </View>
					   
					   <View
							style = {{flexDirection:'column', alignItems:'center', justifyContent :'center', marginRight:10, width:100,
						
						   
							height:80,
							marginLeft:20,
							}}
							>
					   
					    <TouchableOpacity
							  style={styles.punchout}
							  onPress={this.order}
							  underlayColor='#ff0000'>
								<Text style={styles.submitText}>{myConstClass.field_map_punchout}</Text>
								
					   </TouchableOpacity>
					    <Text style={{textAlign:'center', color:'#525252', marginTop:7, fontSize:11,fontFamily:'museo300-regular-webfont'}}>07:30 pm</Text>
					   
					   </View>
				   
				   </View>
				   
				   
				   
				 
				
				 
				 
				 </View>
				 
				 <Text style={{textAlign:'center', color:'#525252',  marginTop:15,fontSize:15,fontFamily:'museo100-regular-webfont'}}>{myConstClass.distance_covered}</Text>
				 
				  <Text style={{textAlign:'center', color:'#525252', marginTop:7, fontSize:18,fontFamily:'museo700-regular-webfont'}}>18.9 Kms</Text>
				  
				
				  
				 <MapView
				 
				  provider={this.props.provider}
				  style={{ flex: 1, marginTop:20 }}
				  region={this.getMapRegion()}
				>
				  <Marker.Animated
					ref={marker => { this.marker = marker; }}
					coordinate={this.state.coordinate}
				  />
      </MapView>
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
     
	
	 paddingVertical:20,
	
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
	  fontFamily:'museo700-regular-webfont'
  }
	});
