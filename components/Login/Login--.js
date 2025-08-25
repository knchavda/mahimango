	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight, AsyncStorage } from 'react-native';

	import * as Font from 'expo-font';
   
	import * as myConstClass from '../EnConstant';







	export default class Splash extends React.Component {
		
		static navigationOptions = {
		title: '',
		 header: null,
	  };
	  
	  
	   constructor(props) {
		    super(props);
		    this.state= { 
			mobilenumber:'',
			}
			this.loginsubmit = this.loginsubmit.bind(this)
	   }
	 
		static navigationOptions = ({ navigation, screenProps }) => ({
                  drawerLockMode: 'locked-closed'
});



 componentWillMount() {
    
  }
 
  
 componentDidMount() {
   // Enable fallbacks if you want `en-US` and `en-GB` to fallback to `en`

  }

		
		loginsubmit(){
			
			this.props.navigation.navigate('Verification');
			/* if(this.state.mobilenumber == ''){
				alert('please enter mobile number');
				return;
			}
			
			 AsyncStorage.setItem('mobile', this.state.mobilenumber);
	alert(this.state.mobilenumber);
	
	AsyncStorage.getItem("mobile").then((value) => {
		  alert(value);
          
      }).done(); */
			
			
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
			
			<Text style={styles.titleText} >{myConstClass.loginuser}</Text>
				
           
			
			
			<Text style={styles.phonetext} >
				{myConstClass.userphonenumber}
                
            </Text>
			
			<TextInput
          style={styles.inpTextPhoneNumber}
          placeholder={myConstClass.registrednumber}
          onChangeText={(mobilenumber) => this.setState({mobilenumber})}
          />
		  
		  
		 <TouchableHighlight
					  style={styles.submit}
					  onPress={this.loginsubmit}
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
			  fontFamily:'museo900-regular-webfont',
                  fontSize: 18,
			  
			
		},
		
		phonetext:{
			  marginTop:30,
			 
			  paddingLeft:45,
			  textAlign: 'left',
			 fontFamily:'museo500-regular-webfont',
              fontSize: 15,
			  	
		},
		
		inpTextPhoneNumber:{
			marginTop:5,
			height:50,
			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,
			paddingLeft:10,
			width : 280,
			marginLeft:30,
			marginRight:20,
			fontFamily:'museo300-regular-webfont',
			shadowColor: '#e3e3e3',
									shadowOffset: { height: 2, width: 2 },
									shadowOpacity: 0.5,
									shadowRadius: 1,
									elevation: 3,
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
    marginTop:20,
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
	  fontFamily:'museo700-regular-webfont',
	  fontSize:16,
  }
		
	});
