import React from 'react';
import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity,Alert, ScrollView ,AsyncStorage, BackHandler} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as Permissions from 'expo-permissions';
import * as myConstClass from '../EnConstant';
import * as myAppConst from '../AppConstants';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
export default class AddClaim extends React.Component {

static navigationOptions = {
title: '',
comments:'',
 header: null,
 
};
 constructor(props) {
		    super(props);
		    this.state= { 
			price:'',
			comments:'',
			userId:'',
			photo1:'Please attach photo of bill',
			clr1:'#a4a4a4'
			              
			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.navigatetoeditProfile = this.navigatetoeditProfile.bind(this);
			
	   }
	 
		static navigationOptions = ({ navigation, screenProps }) => ({
                  //drawerLockMode: 'locked-closed'
});
		
		
		async componentWillMount() {
			
			AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
                             console.log("userId=="+value,this.state.userId+"")

                            }.bind(this));


					  }).done();
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}
		
		
		handleBackButtonClick() {
    this.props.navigation.goBack(null);
    return true;
}

navigatetoeditProfile(){
	
	 this.props.navigation.navigate('EditProfile')
}
async _upload() {





				let result = await ImagePicker.launchImageLibraryAsync({
					   exif: true,
					   //allowsEditing: true,
					  // base64: true,
					   quality: 1,
					   aspect: [4, 3],

					 });

					 console.log('result ', result);

					 if (result.cancelled) {
						 console.log('cancelled ', result);
					   return;
					 }


					 //console.log(result);
				  let localUri = result.uri;

				  let filename = localUri.split('/').pop();
				  let match = /\.(\w+)$/.exec(filename);
				  let type = match ? 'image/${match[1]}' : 'image';
				  this.setState({imageurl: localUri}, function(){
							}.bind(this));
				  var photo = {
				   uri: result.uri,
					type: result.type,
					name: result.uri.fileName,
				}
				console.log(this.state.imageurl);
                 this.setState({photo1:'Bill attached successfully.',clr1:'#000'});
				this.setState({imagetype: result.type}, function(){
							}.bind(this));

							this.setState({filename: result.name}, function(){
							}.bind(this));


}
 _addClaim(){
	 if(this.state.price == ''){
		alert('Please enter the price.'); 
	 }
	 else{
				 let formData = new FormData();
		 if(this.state.imagetype == ''){
		 formData.append('photo', '');
	 }else{
		  formData.append('photo', { uri: this.state.imageurl, name: 'image.jpg',type: 'image/jpg'});
	 }
	 
	 	 formData.append('uid',  this.state.userId);
	  formData.append('price', this.state.price);
	   formData.append('description', this.state.comments);
	   console.log(formData);
	   
	    return fetch('https://mypledgeapp.com/getsalesclaim',{
  method: 'POST',
  headers : {
'Accept': 'application/json',

 'Content-Type': 'multipart/form-data',
},
  body: formData,
  }).then((response) => response.json())
    .then((responseJson) => {
		//console.log(responseJson);
		if(responseJson.status == true)
		{
			this.props.navigation.navigate('ClaimDetail')
			/* Alert.alert(
		'',
       'Claim added successfully.',
             [
            {text: 'OK',  onPress: () =>  this.props.navigation.navigate('ClaimDetail'), style: 'cancel'},
            ],
              { cancelable: false }

        */
		}
		else{
			
			if(responseJson.messages.photo){
				//console.log(responseJson.messages.photo[0]);
				alert('Please upload an image.');
			}
			else if(responseJson.messages.description){
				alert(responseJson.messages.description['0']);
			}
			else{
			alert('Something went wrong.');	
			}
			
		}
	}) 
	 }

	 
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
						  
						  
						  <View style={{ flex:8, flexDirection:'row', marginTop:15,
						  
						 
						  }}>
								  <TouchableOpacity activeOpacity={.5} onPress={this.handleBackButtonClick} style={{flex:1,alignItems:'flex-start',

								  }}>
									<Image
									  style = {{height:25, width:25, marginLeft: 5, marginTop: 5, alignSelf:'center'}}
									 source={require('../../assets/back.png')}
								 />
								</TouchableOpacity>	
								
								

								<Text style={{flex:9, textAlign:'center', color:'#000000', fontSize: 18,  fontFamily:'museo900-regular-webfont',
								 marginRight:10,
								paddingTop:5,
								}}>{myConstClass.add_claim_title}</Text>
						</View>
						
				</View>
				
				<KeyboardAwareScrollView 
				
				// innerRef={ref => {
					//this.scroll = ref
				 // }}
				
				extraHeight={200} enableOnAndroid={true} keyboardShouldPersistTaps="handled" 
                           contentContainerStyle={styles.contentContainer}>
				
				 
				             
							            <Text style={{color:'#000', fontSize: 14, height:20, marginLeft:5, marginTop:5,fontFamily:'museo700-regular-webfont'}}>{myConstClass.add_claim_price}</Text>
								  
											  <TextInput
												  style={styles.inpText}
												  placeholderTextColor = '#a4a4a4'
												  placeholder={myConstClass.add_claim_price_placeholder}
												  onChangeText={(price) => this.setState({price})}
												  />
												  
												  
												  
												   <Text style={{color:'#000', fontSize: 14, height:20, marginLeft:5, marginTop:15,fontFamily:'museo700-regular-webfont'}}>{myConstClass.add_claim_attachphoto}</Text>
												  
												  <View
													style={styles.voice_message_text}
													>
							
													<Text style={{ flex:8,color: this.state.clr1, fontSize: 14, paddingLeft:10 ,fontFamily:'museo300-regular-webfont'}}>{this.state.photo1}</Text>
													
													
													
													
													<View 
														style = {{alignItems:'center', justifyContent:'center',
														
														width:60,
														height:'100%',
														flex:2,flexDirection:'row'
														}}
													>
													<TouchableOpacity>
													
													</TouchableOpacity>
													<TouchableOpacity onPress={() => this._upload()}>
														 <Image
															style = {{height:18, width:17, alignSelf:'center'}}
														   source={require('../../assets/attachment.png')}
														/>
														</TouchableOpacity>
												   </View >
							
						                     </View>
											 
											 
											  <View style={{ flexDirection:'row', marginTop: 15, marginLeft:10, }}>
					   
					                <Text style={{ color: '#000000',fontSize: 14,  fontFamily:'museo700-regular-webfont' }}>{myConstClass.add_claim_comments}</Text>
					   
					   
					         </View>  
							 
							 
							 <TextInput
							  style={styles.inp_message}
							   placeholderTextColor = '#a4a4a4'
							  placeholder={myConstClass.add_claim_comments_placeholder}
							  onChangeText={(comments) => this.setState({comments})}
							  />
							 
                             
							 <TouchableHighlight
							  style={styles.submit}
							 onPress={() => this._addClaim()}
							  underlayColor='#ff0000'>
								<Text style={styles.submitText}>{myConstClass.add_claim_btn_Upload}</Text>
				           </TouchableHighlight>
				 
				 
                         </KeyboardAwareScrollView>
				
		  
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
  
  inpText:{
			marginTop:3,
			height:50,
			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,
			
			width : '100%',
			paddingLeft:7,
			fontFamily:'museo300-regular-webfont'
		},
		
		voice_message_text:{
			marginTop:5,
			height:50,
			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,
			
			paddingRight:5,
			
			width : '100%',
			flexDirection:'row',
			
			justifyContent:'center',
			alignItems:'center'
			
			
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
		
	});
