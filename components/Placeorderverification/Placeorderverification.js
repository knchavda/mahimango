	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight, AsyncStorage,ToastAndroid,BackHandler  } from 'react-native';

	import firebase from 'firebase/app'
    import 'firebase/auth'
	import * as myConstClass from '../EnConstant';
	import NetInfo from '@react-native-community/netinfo';
	import * as myAppConst from '../AppConstants';
	
	import { StackActions, NavigationActions } from 'react-navigation';
	
	export default class Placeorderverification extends React.Component {
		
		static navigationOptions = {
		title: '',
		 header: null,
	  };
	  
	  
	   constructor(props) {
		    super(props);
		    this.state= { 
						 
						   mobilenumber:'',
						   orderarr:[],
						   comingfromabout:'', 
						   user_role:'',
						   requestId:'',
						   full_code:'',
						   code1:'',
						  code2:'',
						  code3:'',
						  code4:'',
						
						  
			}
			
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.loginsubmit = this.loginsubmit.bind(this)
	   }
	 
		static navigationOptions = ({ navigation, screenProps }) => ({
                  drawerLockMode: 'locked-closed'
});
		
		
		
		componentWillMount() {
			 BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
			var order  = [];
			 order = this.props.navigation.state.params.orderdata;
			var comingfromabout = this.props.navigation.state.params.coming_from;
			
			
			
			
			
			 this.setState ({orderarr:  order}, function(){
			                  
							 console.log('result of array on order screen', this.state.orderarr[0]+ "-"+comingfromabout);
								
                            }.bind(this));
			
			
			this.setState ({comingfromabout: comingfromabout})
			console.log('result of array on order ', order[0]);
			
		
			
					  
					  
					  AsyncStorage.getItem(myAppConst.LOGINMOBILENUMBER).then((value) => {
						
						
						  this.setState({mobilenumber:'+91'+value})
						
						
					  }).done(); 
					  
					  
					   AsyncStorage.getItem(myAppConst.USER_ROLE).then((value) => {
						 
						   
						   
						  this.setState({user_role: value})
						  
						  //alert(this.state.user_role);
						  this.onNeximoMsgCall();
						
						
					  }).done(); 
					  
					  
				  
					  
  }
		
		
		loginsubmit(){
			
			
			
			
	 this.props.navigation.navigate('HomeScreenSales');
	}
	
	
	handleBackButtonClick() {
			this.props.navigation.state.params.onSelect3('');
    this.props.navigation.goBack(null);
    
	//this.props.navigation.closeDrawer();
	
	
    return true;
}
	
	
	
	onNeximoMsgCall = async () =>{
		let urllocal = 'https://api.nexmo.com/verify/json?api_key='+myAppConst.NEXIMOKEY+'&api_secret='+myAppConst.NEXIMOSECRET+'&number='+this.state.mobilenumber+'&code_length=4&pin_expiry=300&brand=Mahimango code'
		 
		 console.log('url local', urllocal)
		 
		 
		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		
		if(responseJson.status == 0){
			console.log('requestId'+ responseJson.request_id)
			this.setState({requestId: responseJson.request_id})
			
			this.setState({isLoading:false})
			
			
			
		}else{
			
			alert(responseJson.error_text)
			this.setState({isLoading:false})
		}
      console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });
	}
	
	
	
	
	verifycheck = () => {
		
		
		
		const {code1} = this.state
		 const {code2} = this.state
		 const {code3} = this.state
		 const {code4} = this.state
		 
		  if(this.state.code1 == ''){
			  alert('please enter otp code');
			  return;
		  }
		  
		  if(this.state.code2 == ''){
			  alert('please enter otp code');
			  return;
		  }
		  
		  if(this.state.code3 == ''){
			  alert('please enter otp code')
			  return;
		  }
		  
		  if(this.state.code4 == ''){
			  alert('please enter otp code')
			  return;
		  }
		 /* const {code5} = this.state
		 const {code6} = this.state */
		
		
		let code = code1+code2+code3+code4+"";
		
		
		
		
		this.setState({full_code: code}, function(){
			//alert(this.state.full_code+"");
			
			NetInfo.fetch().then(state => {
           if(state.isConnected)
           {
			  
			    let urllocal = 'https://api.nexmo.com/verify/check/json?api_key='+myAppConst.NEXIMOKEY+'&api_secret='+myAppConst.NEXIMOSECRET+'&request_id='+this.state.requestId+'&code='+code+'&ip_address=54.196.105.96'
		 
		 console.log('url local', urllocal)
		 
		 
		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({loginenable:false})
		if(responseJson.status == 0 ){
			
			   
			this.props.navigation.state.params.onSelect3('dummy');
             this.props.navigation.goBack(null);
    
	//this.props.navigation.closeDrawer();
	
	
    return true;


		}else{
			this.setState({loginenable:false})
			alert(responseJson.error_text)
		}
      console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({loginenable:false})
    });
			  
			  
		   }else{
			   alert('Please check your internet connection.')
		   }
			})
			
			
        }.bind(this));
		
		
		
		
       
	
    }
	
	
	
	reset = () => {
       
            this.setState({code1:''})
			 this.setState({code2:''})
			  this.setState({code3:''})
			   this.setState({code4:''})
			   this.setState({full_code:''})
			   this.setState({request_id:''})
			   
        }
    
	
		
	  render() {
		return (
		  <View style={styles.container}>
		   
			
			 <ImageBackground
			 style={styles.backgroundImage}
			  source={require('../../assets/login_bg.jpg')}
			/>
			
			
			<View 
			 style={styles.roundedview}
			>
			
			 <Image
			 style={styles.logoImage}
			  source={require('../../assets/logo.png')}
			/>
			
			<Text style={styles.titleText} >
			   {myConstClass.verifytext}
                
            </Text>
			
			
			<Text style={styles.phonetext} >
			
				 {myConstClass.codestatictext}
                 
            </Text>
			
			
			<View
			style={{flexDirection:'row', alignItems:'center', justifyContent:'center'}}
			>
			
			<Text style={styles.phonetext1} >
			
			{this.state.mobilenumber}
                 
            </Text>
			<Text style={styles.phonetext1} >
			 
                 {myConstClass.codestatictext1}
            </Text>
		</View>
			
	       <View  
             style = {styles.verifycodeinput}
             >
			 
			 <TextInput
          style={styles.inpTextPhoneNumber}
		   maxLength={1}
		    returnKeyType = { "next" }
           keyboardType={'numeric'}
		   enablesReturnKeyAutomatically={true}
		   onSubmitEditing={() => { this.secondTextInput.focus(); }}
		    blurOnSubmit={false}
          onChangeText={(code1) => {
			  
			  this.setState({code1})
		    
			
			if(code1 && code1.length==1){
				//alert('hii')
				this.refs.second.focus(); 
			}
		  }
		  
		  }
         autoFocus = {true}
          />
			  <TextInput
			    ref={'second'}
          style={styles.inpTextPhoneNumber}
		   maxLength={1}
           returnKeyType = { "next" }
           keyboardType={'numeric'}
		   onSubmitEditing={() => { this.thirdTextInput.focus(); }}
		    blurOnSubmit={false}
          onChangeText={(code2) => {
			  
			  this.setState({code2})
		    
			
			if(code2 && code2.length==1){
				//alert('hii')
				this.refs.third.focus(); 
			}
		  }
		  }
          />
		   <TextInput
		   ref={'third'}
          style={styles.inpTextPhoneNumber}
		   maxLength={1}
          returnKeyType = { "next" }
           keyboardType={'numeric'}
		   onSubmitEditing={() => { this.fourthTextInput.focus(); }}
		    blurOnSubmit={false}
          onChangeText={(code3) => {
			  
			  this.setState({code3})
		    
			
			if(code3 && code3.length==1){
				//alert('hii')
				this.refs.fourth.focus(); 
			}
		  }
		  }
          />
		   <TextInput
		   ref={'fourth'}
          style={styles.inpTextPhoneNumber}
		   maxLength={1}
          
           keyboardType={'numeric'}
		   
		    
          onChangeText={(code4) => {
			  
			  this.setState({code4})
		    
			
			if(code4 && code4.length==1){
				//alert('hii')
				
			}
		  }
		  }
          />
		  

		  
	 </View>
	 {false &&
			 
			<Text style={styles.resendotp}>{myConstClass.resendtext}</Text>
	 }
		  
		 <TouchableHighlight
					  style={styles.submit}
					  onPress={this.verifycheck}
					  underlayColor='#ba2123'>
						<Text style={styles.submitText}>{myConstClass.btn_place_order}</Text>
				   </TouchableHighlight>
				 
      
		  
			</View>
			
			
			
			 
		
		  </View>
		);
	  }
	}

	const styles = StyleSheet.create({
	  container: {
		flex: 1,
		backgroundColor: '#ffffff',
		alignItems: 'center',
		justifyContent: 'center',
		
		shadowColor: '#d1d3d2',
		shadowOffset: { height: 3, width: 3 },
		shadowOpacity: 0.75,
	    shadowRadius: 1,
		elevation: 10,
	  },
	  
	   backgroundImage: {
			flex: 1,
			width: '100%',
			
		},
		
		logoImage: {
			
			width: 150,
			height:80,
			marginTop:10,
			justifyContent:'center',
			alignItems:'center',
			alignSelf:'center', 
			
		},
		
		roundedview:{
		     flex:1,
			marginRight:20,
		  marginLeft:20,
			height:510,
			width: 330,
		paddingTop:20,
		paddingBottom:10,
		backgroundColor:'#ffffff',
		borderRadius:10,
		marginBottom:40,
		
		borderColor: '#fff',
		
		 
			position:'absolute'
			
		},
		titleText:{
			  marginTop:20,
			  width:'100%',
			  textAlign: 'center',
			  
                  fontSize: 18,
				  fontFamily:'museo900-regular-webfont'
			  
			
		},
		
		phonetext:{
			  marginTop:20,
			 
			   
			  textAlign: 'left',
			  fontWeight: 'normal',
			  textAlign: 'center',
              fontSize: 15,
			  paddingLeft:20,
			  paddingRight:20,
			  fontFamily:'museo300-regular-webfont'
			  	
		},
		
		phonetext1:{
			  marginTop:7,
			 
			  textAlign: 'center',
			  fontWeight: 'normal',
			  textAlign: 'left',
              fontSize: 15,
			  paddingLeft:3,
			  fontFamily:'museo300-regular-webfont'
			  	
		},
		
		inpTextPhoneNumber:{
			
			height:30,
			width : 35,
			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,
			marginLeft:5,
			marginRight:5,
			padding: 5,
			fontFamily:'museo300-regular-webfont',
			textAlign:'center',
		},
		
		buttonredsubmit:{
			
			marginTop:20,
			alignItems:'center',
			textAlign:'center',
			height: 40,
			width: 100,
			
			
		},
		submit:{
	 height:45,
	 width:180,
    marginRight:10,
    marginLeft:10,
    marginTop:15,
    paddingTop:10,
    paddingBottom:10,
    backgroundColor:'#ba2123',
    borderRadius:7,
    borderWidth: 1,
    borderColor: '#ba2123',
	alignSelf:'center',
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
  resendotp:{
      color:'#ff0000',
      textAlign:'center',
	  alignSelf:'center',
	  marginTop:30,
	  borderBottomColor: '#ff0000',
        borderBottomWidth: 1,
		fontFamily:'museo300-regular-webfont'
  },
  verifycodeinput:{
	  
	 
	  flexDirection:'row',
	  marginTop:20,
	  
	 alignSelf:'center',
	 height:120,
	 
	  borderRadius:7,
	  fontFamily:'museo300-regular-webfont'
    
	  
  }
		
	});
