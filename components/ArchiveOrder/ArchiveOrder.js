	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler  } from 'react-native';
import { NavigationActions } from "react-navigation";


import * as myConstClass from '../EnConstant';
	export default class ArchiveOrder extends React.Component {
		
		static navigationOptions = {
		title: '',
		 header: null,
	  };
	  
	  
	   constructor(props) {
		    super(props);
		    this.state= {
			              
			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.navigateToArchiveHistory = this.navigateToArchiveHistory.bind(this);
			
			
	   }
	 
		static navigationOptions = ({ navigation, screenProps }) => ({
                  //drawerLockMode: 'locked-closed'
});
		
		
		componentWillMount() {
			
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}
		
		
		navigateToArchiveHistory(){
			
		}
		
		handleBackButtonClick() {
			
    this.props.navigation.goBack(null);
	//this.props.navigation.closeDrawer();
	
	
    return true;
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
								
								

								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18, paddingRight:5, fontFamily:'museo900-regular-webfont',  paddingTop: 5}}>{myConstClass.archive_order_title}</Text>
								
								
								
						</View>
						
						
						
				</View>
				
				
				 <ScrollView contentContainerStyle={styles.contentContainer}>
				 
				             
							 <View
								  style = {{flexDirection: 'row',height:100,  marginLeft:15, marginRight:15,
								  
								  borderRadius:7, borderWidth: 1, borderColor: '#d3d3d3',
								   
							
									shadowColor: '#e3e3e3',
									shadowOffset: { height: 3, width: 3 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,
								 
								  }}
								  > 
								  
								
									 <View
								      style = {{flexDirection: 'column', flex:9,
                                      paddingLeft:7, paddingRight:3,
									  
									  }}
								       >  
									
										<View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.order_history_orderon}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 10,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont'}}>24-12-2018</Text>
										 
										 </View>
										 
										 <View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.ordered_by}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 10,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont' }}>Singla Karyana Store, Panchkula</Text>
										 </View>
										 
										 <View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.dispatched_on}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 10,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont'}}>25-12-2018</Text>
										</View>
									 
									 
								   
								  
								</View>
								
								<View
								style = {{flex:1 ,alignSelf:'center', marginRight:7, flex:1,marginRight:7, alignItems:'center', }}
								>
								 <Image
										  style = {{height:25, width:15}}
										 source={require('../../assets/arrow_red.png')}
									 />
									 
								</View>	 
								  	  
						    </View>	  
							
				 
				            
							  <View
								  style = {{flexDirection: 'row',height:100, paddingLeft:7, paddingRight:3, marginLeft:15, marginRight:15, marginTop: 10,
								  
								  borderRadius:7, borderWidth: 1, borderColor: '#d3d3d3',
								  shadowColor: '#d3d3d3',
									shadowOffset: { height: 3, width: 3 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,
								 
								  }}
								  > 
								  
								
									 <View
								      style = {{flexDirection: 'column', flex:9 }}
								       >  
									
										<View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.order_history_orderon}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 10,  height:25, marginTop: 8,  fontFamily:'museo500-regular-webfont'}}>24-12-2018</Text>
										 
										 </View>
										 
										 <View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12, fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.ordered_by}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontFamily:'museo500-regular-webfont' ,fontSize: 10,  height:25, marginTop: 8}}>Singla Karyana Store, Panchkula</Text>
										 </View>
										 
										 <View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.dispatched_on}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 10,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont'}}>25-12-2018</Text>
										</View>
									 
									 
								   
								  
								</View>
								
								<View
								style = {{flex:1 ,alignSelf:'center', marginRight:7, flex:1,marginRight:7, alignItems:'center', }}
								>
								 <Image
										  style = {{height:25, width:15}}
										 source={require('../../assets/arrow_red.png')}
									 />
									 
								</View>	 
								  	  
						    </View>	  
							
							
							 
							 <View
								  style = {{flexDirection: 'row',height:100, paddingLeft:7, paddingRight:3, marginLeft:15, marginRight:15, marginTop: 10,
								  
								  borderRadius:7, borderWidth: 1, borderColor: '#d3d3d3',
								   shadowColor: '#d3d3d3',
									shadowOffset: { height: 3, width: 3 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,
								 
								  }}
								  > 
								  
								
									 <View
								      style = {{flexDirection: 'column', flex:9 }}
								       >  
									
										<View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.order_history_orderon}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 10,  height:25, marginTop: 8,  fontFamily:'museo500-regular-webfont'}}>24-12-2018</Text>
										 
										 </View>
										 
										 <View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12, fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.ordered_by}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontFamily:'museo500-regular-webfont' ,fontSize: 10,  height:25, marginTop: 8}}>Singla karyana store, Panchkula</Text>
										 </View>
										 
										 <View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.dispatched_on}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 10,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont'}}>25-12-2018</Text>
										</View>
									 
									 
								   
								  
								</View>
								
								<View
								style = {{flex:1 ,alignSelf:'center', marginRight:7, flex:1,marginRight:7, alignItems:'center', }}
								>
								 <Image
										  style = {{height:25, width:15}}
										 source={require('../../assets/arrow_red.png')}
									 />
									 
								</View>	 
								  	  
						    </View>	  
							
							
							 <View
								  style = {{flexDirection: 'row',height:100, paddingLeft:7, paddingRight:3, marginLeft:15, marginRight:15, marginTop: 10,
								  
								  borderRadius:7, borderWidth: 1, borderColor: '#d3d3d3',
								   shadowColor: '#d3d3d3',
									shadowOffset: { height: 3, width: 3 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									elevation: 3,
								 
								  }}
								  > 
								  
								
									 <View
								      style = {{flexDirection: 'column', flex:9 }}
								       >  
									
										<View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.order_history_orderon}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 10,  height:25, marginTop: 8,  fontFamily:'museo500-regular-webfont'}}>24-12-2018</Text>
										 
										 </View>
										 
										 <View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12, fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.ordered_by}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontFamily:'museo500-regular-webfont' ,fontSize: 10,  height:25, marginTop: 8}}>Singla karyana store, Panchkula</Text>
										 </View>
										 
										 <View
										  style = {{flexDirection: 'row' }}
										   >  
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 12,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.dispatched_on}</Text>
									
									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 10,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont'}}>25-12-2018</Text>
										</View>
									 
									 
								   
								  
								</View>
								
								<View
								style = {{flex:1 ,alignSelf:'center', marginRight:7, flex:1,marginRight:7, alignItems:'center', }}
								>
								 <Image
										  style = {{height:25, width:15}}
										 source={require('../../assets/arrow_red.png')}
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
