	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler ,AsyncStorage, ToastAndroid  } from 'react-native';
import { NavigationActions } from "react-navigation";


import * as myConstClass from '../EnConstant';
import * as myAppConst from '../AppConstants';
import Loader from '../loader';
// import Moment from 'moment';
	export default class RejectedTab extends React.Component {
		
		static navigationOptions = {
		title: '',
		 header: null,
	  };
	  
	  
	   constructor(props) {
		    super(props);
		    this.state= { userId:'', 
              totalPageCount:0,
			  currentPage:1,
			 
			  isLoading: false,
			  claimarray:[],
			  nodata: true,
			  
			              
			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
	   }
	 
		static navigationOptions = ({ navigation, screenProps }) => ({
                  //drawerLockMode: 'locked-closed'
});
		
		
		componentWillMount() {
			
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
	
	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {
						
						
						  
						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                               this.getdata();
                            }.bind(this));
		
						
					  }).done(); 
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}
		
		
		handleBackButtonClick() {
			
    this.props.navigation.goBack(null);
	//this.props.navigation.closeDrawer();
	
	
    return true;
}

  getdata= ()=>{
	  
	  this.setState({isLoading:true})
	 let urllocal = myAppConst.BASE_URL+'getclaimhistory/19'
		 console.log('url local', urllocal)
		 
		 
		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		if(responseJson.status == true){
			  
			  var arr = []
			  
			   if(responseJson.data.length > 0){
				   this.setState({nodata:false})
				    
					responseJson.data.map((data,key)=>{
						
						if(data.claim_status == 0){
							
							arr.push(data)
							
							
                                    
							
						}
						
					
					
					})
					
					
					if(arr.length>0){
						
						this.setState({claimarray: arr})
						console.log('result tab',arr+"---"+ this.state.claimarray )
					}else{
						this.setState({nodata:true}) 
					}
				   
			   }else{
				  this.setState({nodata:true}) 
			   }
			 
			 
    
		}else{
			 this.setState({nodata:true})
			alert(responseJson.data);
			
		}
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });
	  
  };

		
	  render() {
		return (
		  <View style={styles.container}>
		   
		      <Loader
         loading={this.state.isLoading} />
				
				
				
				{this.state.nodata &&
					 
					 <View      
					 style = {{alignItems:'center', justifyContent:'center', height:400}}
					 >
					 
					  <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 18,  height:25, marginTop: 70, fontFamily:'museo500-regular-webfont', textAlign:'center'}}>No result found</Text>
										 
										 </View>
				 }
				
				
				 <ScrollView contentContainerStyle={styles.contentContainer}>
				 
				             
							 
							   { this.state.claimarray.map((data, key) => (
							 
							 <View
								  style = {{flexDirection: 'row',height:100,  marginLeft:15, marginRight:15,
								  
								  borderRadius:7, borderWidth: 1, borderColor: '#d3d3d3',
								   
							
									shadowColor: '#e3e3e3',
									shadowOffset: { height: 3, width: 3 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,
									marginTop:10,
								 
								  }}
								  > 
								  
								
									 <View
								      style = {{flexDirection: 'column', flex:6,
                                      paddingLeft:7, paddingRight:3,
									  
									  }}
								       >  
									
										<View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.claim_claimed_on}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 10,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont'}}>
											{/* {Moment.utc(data.claim_date*1000).parseZone().format('DD/MM/YY')} */}
											</Text>
										 
										 </View>
										 
										 <View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.claim_price}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 10,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont' }}>{data.total_points}</Text>
										 </View>
										 
										 <View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.claim_status}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 10,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont'}}>{data.claim_status == 1? 'Approved':'Pending'}</Text>
										</View>
									 
									 
								   
								  
								</View>
								
								<View
								style = {{flex:4 ,alignSelf:'center', marginRight:7, flex:1,marginRight:20, alignItems:'center', }}
								>
								 <Image
										  style = {{height:45, width:42}}
										 source={require('../../assets/money.png')}
									 />
									 
								</View>	 
								  	  
						    </View>	  
							
				 
				           
							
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
    paddingVertical: 20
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
