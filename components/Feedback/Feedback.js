	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler, KeyboardAvoidingView,AsyncStorage, ToastAndroid,Linking  } from 'react-native';
import { NavigationActions } from "react-navigation";
import {  Notifications } from 'expo';
import * as myConstClass from '../EnConstant';
import Loader from '../loader';
import { Audio } from 'expo-av';
import * as Permissions from 'expo-permissions';
import * as myAppConst from '../AppConstants';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { RNVoiceRecorder } from 'react-native-voice-recorder';



	export default class Feedback extends React.Component {

		static navigationOptions = {
		title: '',
		 header: null,
	  };


	   constructor(props) {
		    super(props);
			  this.recording ;
		    this.state= { notification: 'Feedback',
			message:'Your Message',
			type_message: 'Type your message here:',
			press_mic:'Press the mic icon to record your voice message:',
			Voice_msg:'Voice Message',
			submit: 'SUBMIT',
			my_message:'',
			 userId:'',
			 isLoading: false,
			 audioFilePath:'',
			         disabled: false  ,
					  timer: 0,
					  showfinalvalue: false,

			}
			this.submit = this.submit.bind(this);
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.startAudioRecording = this.startAudioRecording.bind(this);
			this.stoprecording = this.stoprecording.bind(this);
			this.premissions = this.premissions.bind(this);

	   }

		static navigationOptions = ({ navigation, screenProps }) => ({
                  //drawerLockMode: 'locked-closed'
});


		_handleNotification = (notification) => {


	try{

		console.log('data android home', notification)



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


		componentWillMount() {
			 const { navigation } = this.props;

     this.focusListener = navigation.addListener("didFocus", () => {
       this._notificationSubscription = Notifications.addListener(this._handleNotification);
    });

    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);

	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {

						  this.setState ({userId: value+""}, function(){
			                this.premissions();
                            }.bind(this));

					  }).done();
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}

async	premissions(){



}


	async	startAudioRecording(){

		if(!this.state.disabled){
			const { status } = await Permissions.askAsync(Permissions.AUDIO_RECORDING);
  if (status === 'granted') {
           const recording  = new Audio.Recording();

		   this.recording =recording
				try {
				  await recording.prepareToRecordAsync(Audio.RECORDING_OPTIONS_PRESET_HIGH_QUALITY);
				  await recording.startAsync();
				  let status  = 	recording.getStatusAsync()
				console.log('status==', status);

				ToastAndroid.showWithGravity(
										  'Your audio recording start, Please record some feedback, After recording please click stop',
										  ToastAndroid.SHORT,
										  ToastAndroid.CENTER,
										);



				this.setState({disabled : true})

				this.interval = setInterval(
    () => this.setState((prevState)=> ({ timer: prevState.timer + 1 })),
    1000
  );


				  // You are now recording!
				} catch (error) {
				  // An error occurred!
				}





  } else {
    alert('Audio Premission not granted')
  }
		}else{

			this.stoprecording()

		}







		}


	async stoprecording(){

			 if( this.recording != null){

				var stop =  this.recording.stopAndUnloadAsync()

				console.log('stop', stop)
				if(stop){
					var uri  =  this.recording.getURI()


		           console.log('uri', uri);

				   this.setState({audioFilePath:uri})
				  this.setState({disabled : false})

				  ToastAndroid.showWithGravity(
										  'Your audio recording finish please click submit to send feedback.',
										  ToastAndroid.SHORT,
										  ToastAndroid.CENTER,
										);

				 clearInterval(this.interval);
				   //Linking.openURL(uri)
				   this.setState({showfinalvalue: true})

				}else{
					console.log('stop', stop)
				}
			}else{
				 alert('Please start recording first');
				  this.setState({disabled : false})
				   this.setState({showfinalvalue: false})
			}


			this.recording = null;
		}


		submit() {

			console.log('message', this.state.my_message );
   if(this.state.my_message == ''  && this.state.audioFilePath == ''){


		  alert('Please input some message/Voice feedback.');
		 return;



	 }


	 {/*if(this.state.audioFilePath == ''){

		 alert('Please input some message');
		 return;
	 }*/}


	 this.setState({isLoading:true})
	 let formData = new FormData();


	  this.setState({loginenable:true})

	 formData.append('uid',  this.state.userId);
	  formData.append('message', this.state.my_message);
	  if( this.state.audioFilePath != ''){

		  formData.append('audio_file', { uri: this.state.audioFilePath, name: 'recording-e70c55d9-078b-43e8-8824-2b7d4c79409c.m4a',type: 'user/m4a'});

	   //formData.append('audio_file', this.state.audioFilePath);
	  }




  console.log(formData);


   return fetch(myAppConst.BASE_URL+'feedbackapi',{
  method: 'POST',
  headers : {
'Accept': 'application/json',

 'Content-Type': 'multipart/form-data',
},
  body: formData,
  }).then((response) => response.json())
    .then((responseJson) => {


	  console.log("response image", responseJson)
	   this.setState({isLoading:false})
    if(responseJson.success == true){


			ToastAndroid.showWithGravity(
								  responseJson.message,
								  ToastAndroid.SHORT,
								  ToastAndroid.CENTER,
								);



			this.handleBackButtonClick();
		}else{

			alert(responseJson.message);

		}


  }).catch(err => {
    console.log(err)
	 this.setState({isLoading:false})
    alert(err);

  }) ;



}

recorderComplete = (data)=>{

	console.log(data)

};

		handleBackButtonClick() {
			if(this.recording != null){
	     this.stoprecording();
	  // alert('unmount')
   }
    this.props.navigation.goBack(null);
	//this.props.navigation.closeDrawer();


    return true;
}




	  render() {
		return (
		  <View style={styles.container}>
		   <Loader
            loading={this.state.isLoading} />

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


						  <View style={{ flex:9, flexDirection:'row', marginTop:15}}>
								  <TouchableOpacity activeOpacity={.5} onPress={this.handleBackButtonClick} style={{flex:1,alignItems:'flex-start',}}>
									<Image
									  style = {{height:25, width:25, marginLeft: 5, marginTop: 5}}
									 source={require('../../assets/back.png')}
								 />
								</TouchableOpacity>



								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18, paddingRight:5,fontFamily:'museo900-regular-webfont', paddingTop:5,}}>{myConstClass.notification}</Text>

								<TouchableOpacity activeOpacity={.5} onPress={this.handleBackButtonClick} style={{flex:1,alignItems:'flex-start',}}>
									<Image
									  style = {{height:25, width:25, marginRight: 5, marginTop: 5}}
									 source={require('../../assets/more.png')}
								 />
								</TouchableOpacity>

						</View>



				</View>


				<KeyboardAwareScrollView ref='scroll' extraHeight={0} enableOnAndroid={true} keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.contentContainer}



>

				           <View style={{ flexDirection:'row', marginTop: 20, marginLeft:10 }}>

					         <Text style={{ color: '#000000',fontSize: 15,fontFamily:'museo500-regular-webfont'}}>{myConstClass.message}</Text>


					   </View>


							<TextInput
							enablesReturnKeyAutomatically={true}
                             multiline={true}
							  style={styles.inp_message}
							  placeholder={myConstClass.type_message}
							  onChangeText={(my_message) => this.setState({my_message})}
							  />



						  <View style={{ flexDirection:'row', marginTop: 20, marginLeft:10 }}>

					         <Text style={{ color: '#000000',fontSize: 15,fontFamily:'museo500-regular-webfont'}}>{myConstClass.Voice_msg}</Text>


					   </View>

							 <TouchableOpacity activeOpacity={.5} onPress={this.startAudioRecording} >
							<View
							style={styles.voice_message_text}
							>

							<Text style={{ color: '#989898', fontSize: 10, paddingRight:20,paddingLeft:10 ,textAlign:'center',fontFamily:'museo300-regular-webfont'}}>{myConstClass.press_mic}</Text>

							<View
							style = {{height:25, width:1, backgroundColor:'#d3d3d3', marginLeft:5, marginRight:5}}
							>

							</View>



							<View
								style = {{alignItems:'center', justifyContent:'center',

								width:60,
								height:'100%'
								}}
							>

							{!this.state.disabled &&
								 <Image
								   	style = {{height:21, width:14, alignSelf:'center'}}
							       source={require('../../assets/mic.png')}
								/>
							}

							{this.state.disabled &&
								 <Image
								   	style = {{height:21, width:16, alignSelf:'center'}}
							       source={require('../../assets/pause-sign.png')}
								/>
							}


						   </View >

						    </View>
							  </TouchableOpacity>


							  {this.state.disabled &&
							 <Text
							 style = {{width: '100%', color:'#d3d3d3', marginTop:5, textAlign:'center'}}

							 > Timer: {this.state.timer} Seconds</Text>
							  }



							   {this.state.showfinalvalue &&
							 <Text
							 style = {{width: '100%', color:'#d3d3d3', marginTop:5, textAlign:'center'}}

							 >  {this.state.timer} Seconds Video Available</Text>
							  }


							 <View
							 style = {{flexDirection:'row', alignItems:'center', justifyContent:'center'}}
							 >

							 {!this.state.disabled  &&
							 <TouchableHighlight
							  style={styles.submit}
							  onPress={this.submit}
							  underlayColor='#ff0000'>
								<Text style={styles.submitText}>{myConstClass.submit}</Text>
				           </TouchableHighlight>
							 }

						    {false &&
						    <TouchableHighlight
							  style={styles.submit}
							  onPress={this.stoprecording}
							  underlayColor='#ff0000'>
								<Text style={styles.submitText}>Stop</Text>
				           </TouchableHighlight>
						   }


						    </View>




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

  inp_message:{
			marginTop:10,
			height:130,
			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,
			padding:10,
			width : '100%',
			textAlignVertical: 'top',
			fontFamily:'museo300-regular-webfont',
			fontSize:14,

		},

		voice_message_text:{
			marginTop:10,
			height:40,
			backgroundColor:'#ffffff',
		    borderRadius:7,
			borderColor: '#d3d3d3',
			borderWidth:1,
			paddingLeft:5,
			paddingRight:5,

			width : '100%',
			flexDirection:'row',
			alignItems:'center',
			justifyContent:'center',


		},

	});
