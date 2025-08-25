	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler, Picker  } from 'react-native';
import { NavigationActions } from "react-navigation";

import * as myConstClass from '../EnConstant';

	export default class PlaceOrder extends React.Component {
		
		static navigationOptions = {
		title: '',
		 header: null,
	  };
	  
	  
	   constructor(props) {
		    super(props);
		    this.state= { notification: 'Place Your Order',
			  select_prod:'Select Product',
			  flavor:'Flavour',
			  flavour_placeholder:'Choose your flavour',
			  bottle_size:'Bottle Size',
			  bottle_size_placeholder:'Size',
			  Quantity:'Quantity',
			  Quantity_placeholder:'Quantity',
			  Additional_comments:'Additional Comments',
			  
			  Additional_comments_placeholder:'Type your message here:',
			  place_order:'PLACE ORDER',
			  flavour_message:'',
			  comments:'',
			  language:'',
			  
			              
			}
			this.submit = this.submit.bind(this);
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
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
		
		
		submit() {
			
   alert('In progress...')
	//this.props.navigation.closeDrawer();
	
	
    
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
								
								

								<Text style={{flex:8, fontFamily:'museo900-regular-webfont', textAlign:'center', justifyContent:'center' ,paddingRight:5,  paddingTop: 5, fontSize:18}}>{myConstClass.place_order_title}</Text>
								
								<TouchableOpacity activeOpacity={.5} onPress={this.handleBackButtonClick} style={{flex:1,alignItems:'flex-start',}}>
									<Image
									  style = {{height:25, width:25, marginRight: 5, marginTop: 5,alignSelf:'center'}}
									 source={require('../../assets/add.png')}
								 />
								</TouchableOpacity>	
								
						</View>
						
						
						
				</View>
				
				
				 <ScrollView contentContainerStyle={styles.contentContainer}>
				 
				           <View style={{ flexDirection:'row', marginTop: 20, marginLeft:10, alignItems:'center', justifyContent:'center'  }}>
					   
					         <Text style={{ color: '#000000',fontSize: 13,  fontFamily:'museo700-regular-webfont'}}>{myConstClass.select_prod}</Text>
					   
					   
					      </View>  
							 
							 
							<View
							  style={styles.select_prod_ui}
							 
							  >
							  
							  <View
							  style={{width:'100%', padding:5, alignItems:'center', justifyContent:'center', flexDirection:'row',
							 
							  
							  }}
							 
							  >
							  
							  
								   <View
								   style= {{flexDirection:'column',flex: 3,alignItems:'center', justifyContent:'center',
                                   
								   }}
								   >
								   
									  <View
									  
									  
									  >
										 <Image
									      
										   source={require('../../assets/mango.png')}
										  />
									  </View>
									  <Text style={{ color: '#000000',fontSize: 10,  fontFamily:'museo500-regular-webfont', marginTop:5}}>Cold Drink</Text>
									  
								   </View>
								   
								    <View
								   style= {{flexDirection:'column', flex: 3 ,marginLeft:10, marginRight: 10, alignItems:'center', justifyContent:'center',
								   
								   }}
								   >
								   
									  <View
									 
									  >
										 <Image
									       
										   source={require('../../assets/fizzy.png')}
										  />
									  </View>
									  <Text style={{ color: '#000000',fontSize: 10,  fontFamily:'museo500-regular-webfont', marginTop:3}}>Appy</Text>
									  
								   </View>
								   
								   <View
								   style= {{flexDirection:'column',  flex: 3, alignItems:'center', justifyContent:'center',
								  
								   }}
								   >
								   
									  <View
									  
									  >
										 <Image
									      
										   source={require('../../assets/lemon.png')}
										  />
									  </View>
									  <Text style={{ color: '#000000',fontSize: 10,  fontFamily:'museo500-regular-webfont', marginTop:3}}>Pet Bottle</Text>
									  
								   </View>
								  
								 
							  
							  
							  
							  </View>
							  
							  
							  
							<View
							  style={{width:'100%', padding:5, alignItems:'center', justifyContent:'center', flexDirection:'row', marginTop:10}}
							 
							  >
							  
							  
								   <View
								   style= {{flexDirection:'column', flex: 3,alignItems:'center', justifyContent:'center' }}
								   >
								   
									  <View>
										 <Image
									       
										   source={require('../../assets/mango.png')}
										  />
									  </View>
									  <Text style={{ color: '#000000',fontSize: 10,  fontFamily:'museo500-regular-webfont', marginTop:3}}>Cold Drink</Text>
									  
								   </View>
								   
								    <View
								   style= {{flexDirection:'column', flex: 3 ,marginLeft:10, marginRight: 10, alignItems:'center', justifyContent:'center'}}
								   >
								   
									  <View>
										 <Image
									      
										   source={require('../../assets/fizzy.png')}
										  />
									  </View>
									  <Text style={{ color: '#000000',fontSize: 12,  fontFamily:'museo500-regular-webfont', marginTop:3}}>Appy</Text>
									  
								   </View>
								   
								   <View
								   style= {{flexDirection:'column',  flex: 3, alignItems:'center', justifyContent:'center'}}
								   >
								   
									  <View>
										 <Image
									     
										   source={require('../../assets/lemon.png')}
										  />
									  </View>
									  <Text style={{ color: '#000000',fontSize: 10,  fontFamily:'museo500-regular-webfont', marginTop:3}}>Pet Bottle</Text>
									  
								   </View>
								  
								 
							  
							  
							  
							  </View>
							  
							  
							  
						</View>
							 
							 
							 
							  <View style={{ flexDirection:'row', marginTop: 20, marginLeft:10,}}>
					   
					          <Text style={{ color: '#000000',fontSize: 13,  fontFamily:'museo700-regular-webfont' }}>{myConstClass.flavor}</Text>
					   
					   
					          </View>  
							 
							 
							<View
							  style={styles.choose_flavor_ui}
							  >
							 
							 
							   
							   <Picker
								  selectedValue={this.state.language}
								  style={{ height: 25,width: '100%' }}
								   textStyle={{fontSize: 12}}
								  onValueChange={(itemValue, itemIndex) => this.setState({language: itemValue})}>
								  <Picker.Item label={this.state.flavour_placeholder} value="" />
								 
								</Picker>
							  
							   
							   
							 
							  </View>
							  
							  
							  <View
							  style={{flexDirection:'row', height:50, marginTop: 10}}
							  >
							  
							          <View
							           style={{flex: 4,flexDirection:'column', height:50}}
							           >
							  
							               <Text style={{ color: '#000000',fontSize: 13,  fontFamily:'museo700-regular-webfont', marginLeft:10}}>{myConstClass.bottle_size}</Text>
											  <View
											  style={styles.bottle_size}
											  >
							 
							 
													  <Picker
															  selectedValue={this.state.language}
															  style={{ height: 25,width: '100%' }}
															   
															   
															  onValueChange={(itemValue, itemIndex) => this.setState({language: itemValue})}
															   
															  >
															  <Picker.Item label={this.state.bottle_size_placeholder} value="" />
															 
															</Picker>
							                 </View>
										   
								  </View>
										   
										   <View
										   style= {{flex:1, height:50}}
										   ></View>
										   
										   
										     <View
							                        style={{flex: 4,flexDirection:'column', height:50, marginLeft:10}}
							                   >
							  
												   <Text style={{ color: '#000000',fontSize: 13,  fontFamily:'museo700-regular-webfont'}}>{myConstClass.Quantity}</Text>
													  <View
													  style={styles.quantity}
													  >
									 
									                        <Picker
															  selectedValue={this.state.language}
															  style={{ height: 25,width:100, }}
															  
															  onValueChange={(itemValue, itemIndex) => this.setState({language: itemValue})}>
															  <Picker.Item label={this.state.Quantity_placeholder} value="" />
															 
															</Picker>
							                        </View>
											 </View>
							 
							         </View>
							  
							 
							  
							   
							   
							   
							    <View style={{ flexDirection:'row', marginTop: 40, marginLeft:10, }}>
					   
					                <Text style={{ color: '#000000',fontSize: 13,  fontFamily:'museo700-regular-webfont' }}>{myConstClass.Additional_comments}</Text>
					   
					   
					         </View>  
							 
							 
							 <TextInput
							  style={styles.inp_message}
							  placeholder={myConstClass.Additional_comments_placeholder}
							  onChangeText={(text) => this.setState({comments})}
							  />
							 
							 
							
							  
							  
							 
							 
							 
							 <TouchableHighlight
							  style={styles.submit}
							  onPress={this.submit}
							  underlayColor='#ff0000'>
								<Text style={styles.submitText}>{myConstClass.btn_place_order}</Text>
				           </TouchableHighlight>
							 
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
	paddingLeft:20,
	paddingRight:20,
  },
  
  
  submit:{
	 height:45,
	 width:130,
    marginRight:10,
    marginLeft:10,
    marginTop:20,
    paddingTop:10,
    paddingBottom:10,
    backgroundColor:'#ba2123',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#ba2123',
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
  
  select_prod_ui:{
	        flexDirection:'column',
			marginTop:10,
			
			backgroundColor:'#ffffff',
		    borderRadius:10,
			borderColor: '#d3d3d3',
			borderWidth:1,
			padding:10,
			width : '100%',
			textAlignVertical: 'top',
			shadowColor: '#d7d7d7',
			shadowOffset: { height: 3, width: 3 },
			shadowOpacity: 0.5,
			shadowRadius: 1,
		    elevation: 2,
			
		},
		
		choose_flavor_ui:{
			flexDirection:'row',
			marginTop:10,
			
			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,
			padding:10,
			width : '100%',
			
			
		},
		
		
		inp_message:{
			
			marginTop:10,
			height:120,
			backgroundColor:'#ffffff',
		    borderRadius:10,
			borderColor: '#d3d3d3',
			borderWidth:1,
			padding:10,
			width : '100%',
			textAlignVertical: 'top',
			 fontFamily:'museo300-regular-webfont'
			
		}
		,
		
		bottle_size:{
			marginTop:5,
			
			width:200,
			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,
			padding:10,
			width : '100%',
			
			
			
		},
		
		quantity:{
			marginTop:5,
			
			width:200,
			marginLeft: 15,
			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,

			padding:10,
			width : '100%',
			alignSelf:'flex-end'
			
		},
		
		
  
	});
