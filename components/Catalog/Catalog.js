	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView , BackHandler, Linking,WebView, AsyncStorage, ToastAndroid } from 'react-native';
   import * as myConstClass from '../EnConstant';
import Loader from '../loader';
import * as FileSystem from 'expo-file-system';
import * as Permissions from 'expo-permissions';
import * as myAppConst from '../AppConstants';
//import RNFetchBlob from 'rn-fetch-blob'

	import PDFView from 'react-native-view-pdf';

	export default class Catalog extends React.Component {

		static navigationOptions = {
		title: '',
		 header: null,
	  };


	   constructor(props) {
		    super(props);
		    this.state= { myprofiletext: 'Target History',
			  pdfurl :'' ,
			  isLoading:true,
              userId:'',
               nodata: false,
			}
			this.handleBackButtonClick = this.handleBackButtonClick.bind(this);
			this.getData = this.getData.bind(this);
			this.download = this.download.bind(this);
			this.downloadnew = this.downloadnew.bind(this);
			this.extention = this.extention.bind(this);

	   }




		static navigationOptions = ({ navigation, screenProps }) => ({
                  //drawerLockMode: 'locked-closed'
});


		componentWillMount() {

    BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);

	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){

							  this.getData();
                            }.bind(this));


					  }).done();
}

componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}


		handleBackButtonClick() {
    this.props.navigation.goBack(null);
    return true;
}

async download(){


		const { status } = await Permissions.askAsync(Permissions.CAMERA_ROLL);

	 console.log('url to download ', this.state.pdfurl);
	 this.setState({isLoading:true})
	 	if (status === 'granted') {

				// this.downloadnew();


			 FileSystem.downloadAsync(
			  this.state.pdfurl,
			  FileSystem.documentDirectory +'mango.pdf'
			)
			  .then(({ uri }) => {
				  this.setState({isLoading:false})
							ToastAndroid.showWithGravity(
								  'Downloading Complete',
								  ToastAndroid.SHORT,
								  ToastAndroid.CENTER,
								);

				Linking.openURL(this.state.pdfurl)
			  })
			  .catch(error => {
				console.error(error);
				alert("error"+error);
				this.setState({isLoading:false})
			  });
		}



}




	downloadnew(){
   RNFetchBlob.fetch('GET', this.state.pdfurl, {


  })
  .then((res) => {
    let status = res.info().status;

    if(status == 200) {
		alert('downloaded')
      // the conversion is done in native code

    } else {
      // handle other status codes
	  alert('not downloaded')
    }
  })
  // Something went wrong:
  .catch((errorMessage, statusCode) => {
    // error handling
  })
  }

extention(filename){
    return (/[.]/.exec(filename)) ? /[^.]+$/.exec(filename) : undefined;
  }



	getData(){

		 this.setState({isLoading:true})
	 let urllocal = myAppConst.BASE_URL+'cataloguesearch';

		 //console.log('url local', urllocal)


		 return fetch(urllocal)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({isLoading:false})
		console.log('catalog',responseJson);
		if(responseJson.success == true){

			//if(responseJson.data.length>0){
			   this.setState({nodata:false})
			if(responseJson.data.catalogue!= null){



			  this.setState({pdfurl:"http://docs.google.com/gview?embedded=true&url="+responseJson.data.catalogue})
			}
			//}
			//else{

				// this.setState({nodata:true})
				 //alert(responseJson.message)
			//}

		}else{

			 this.setState({nodata:true})
			//alert('User is not Authorised')
		}
      console.log('response value'+ responseJson.status)
    })
    .catch((error) => {
      console.error(error);
	  this.setState({isLoading:false})
    });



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


						  <View style={{ flex:8, flexDirection:'row', marginTop:15}}>
								  <TouchableOpacity activeOpacity={.5} onPress={this.handleBackButtonClick} style={{flex:1,alignItems:'flex-start',}}>
									<Image
									  style = {{height:25, width:25, marginLeft: 5, marginTop: 5, alignSelf:'center'}}
									 source={require('../../assets/back.png')}
								 />
								</TouchableOpacity>



								<Text style={{flex:8, textAlign:'center', color:'#000000', fontSize: 18, paddingRight:20, fontFamily:'museo900-regular-webfont',  paddingTop: 8}}>{myConstClass.catalogue}</Text>



						</View>



				</View>
				{this.state.nodata &&
				  <View
							style={{flex:1,justifyContent:'center'}}
							>

				             <Text style={{fontSize:16,fontFamily:'museo900-regular-webfont',textAlign:'center'}}>No Result Found</Text>
				</View>
				}

				{!this.state.nodata &&
				            <View
							style={{flex:1,  alignItems:'center', justifyContent:'center'}}
							>

				               <TouchableHighlight

								  style={styles.submit}
								  onPress={this.download}
								  underlayColor='#ff0000'>
									<Text style={styles.submitText}>{myConstClass.download}</Text>
									</TouchableHighlight>
				</View>
				}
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

	  container1: {
    flex: 1,
    flexDirection: 'row',
  },
  preview: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center'
},

	 centerText: {
    flex: 1,
    fontSize: 18,
    padding: 32,
    color: '#777',
  },
  textBold: {
    fontWeight: '500',
    color: '#000',
  },
  buttonText: {
    fontSize: 21,
    color: 'rgb(0,122,255)',
  },
  buttonTouchable: {
    padding: 16,
  },
   submit:{
	 //height:45,
	 //width:180,

    paddingLeft:14,
		paddingRight:14,
    paddingTop:12,
    paddingBottom:12,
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

	});
