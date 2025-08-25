	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight, AsyncStorage,ToastAndroid  } from 'react-native';

	import firebase from 'firebase/app'
    import 'firebase/auth'
	import * as myConstClass from '../EnConstant';
	import * as myAppConst from '../AppConstants';
	import NetInfo from '@react-native-community/netinfo';
	import { StackActions, NavigationActions } from 'react-navigation';
	
	export default class Verification extends React.Component {
		
		static navigationOptions = {
		title: '',
		 header: null,
	  };
	  
	  
	   constructor(props) {
		    super(props);
		    this.state= { 
						  code1:'',
						  code2:'',
						  code3:'',
						  code4:'',
						  code5:'',
						  code6:'',
						  full_code:'',
						  verifiedcode:'',
						  mobilenumber:'',
						  confirmationResult: undefined,
						 
						  user_role:'',
						  requestId :undefined,
						   loginenable: false,
						
						
						  
			}
			
			  firebase.auth().onAuthStateChanged(user => {
            this.setState({user})
			console.log("Verifivation of user"+user);
			
        })
			this.loginsubmit = this.loginsubmit.bind(this)
	   }
	 
		static navigationOptions = ({ navigation, screenProps }) => ({
                  drawerLockMode: 'locked-closed'
});
		
		
		
		componentWillMount() {
			
			var requestIdlocal = this.props.navigation.state.params.requestId;
			/* var id = this.props.navigation.state.params.confirmation;
			
			this.setState ({confirmationResult: id}) */
			
			console.log('result of requestId', requestIdlocal);
			this.setState ({requestId: requestIdlocal+""})
			
			console.log('result of requestId state', this.state.requestId);
			
					  
					  
					  AsyncStorage.getItem(myAppConst.LOGINMOBILENUMBER).then((value) => {
						
						
						  this.setState({mobilenumber:value})
						
						
					  }).done(); 
					  
					  
					   AsyncStorage.getItem(myAppConst.USER_ROLE).then((value) => {
						 
						   
						   
						  this.setState({user_role: value})
						  
						  //alert(this.state.user_role);
						
						
					  }).done(); 
					  
					  
					   AsyncStorage.getItem(myAppConst.NEXIMO_REQUEST_ID).then((value) => {
						
						
						  this.setState ({requestId: value})
						  console.log('result of requestId state', this.state.requestId);
						
					  }).done(); 
					  
					  
					
					  
					  
					  
  }
		
		
		loginsubmit(){
			
			
			
			
	 this.props.navigation.navigate('HomeScreenSales');
	}
	
	
	onSignIn = async () => {
		
		
		
		 
		
		
		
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
			   this.setState({loginenable:true})
             this.verifycheck();
		   }else{
			   alert('Please check your internet connection.')
		   }
			})
			
			
        }.bind(this));
		
		
		
		
		
		      
		
    }
	
	
	verifycheck = () => {
         let urllocal = 'https://api.nexmo.com/verify/check/json?api_key='+myAppConst.NEXIMOKEY+'&api_secret='+myAppConst.NEXIMOSECRET+'&request_id='+this.state.requestId+'&code='+this.state.full_code+'&ip_address=54.196.105.96'
		 
		 console.log('url local', urllocal)
		 
		 
		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({loginenable:false})
		if(responseJson.status == 0 ){
			console.log('response value role'+ responseJson.request_id)
			
			ToastAndroid.showWithGravity(
  'Log in Successfully',
  ToastAndroid.SHORT,
  ToastAndroid.CENTER,
);



                    AsyncStorage.setItem(myAppConst.USER_VERIFIED, true+"")
						 .then( ()=>{
						 console.log('It was saved successfully')
						
						
						 } )
			  
				 if(this.state.user_role == 6 || this.state.user_role == 5 || this.state.user_role == 4){
					 this.reset();
						// this.props.navigation.navigate('HomeScreenNew');
														const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'Drawer1' })],
								});
								this.props.navigation.dispatch(resetAction);
						
						  }
						  else if(this.state.user_role == 7){
							  this.reset();
							  //this.props.navigation.navigate('HomeScreen');
							  
							  	const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'Drawer2' })],
								});
								this.props.navigation.dispatch(resetAction);
							  
						  }else if(this.state.user_role == 8){
							  this.reset();
							  //this.props.navigation.navigate('HomeScreenSales');
							  
							  	const resetAction = StackActions.reset({
								  index: 0,
								  actions: [NavigationActions.navigate({ routeName: 'Drawer3' })],
								});
								this.props.navigation.dispatch(resetAction);
							  
						  }
			
			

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
			 
			<Text style={styles.resendotp}>{myConstClass.resendtext}</Text>
		  
		  
		 <TouchableHighlight
					  style={styles.submit}
					  onPress={this.onSignIn}
					  underlayColor='#ba2123'>
						<Text style={styles.submitText}>{myConstClass.login}</Text>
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
	 width:130,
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
