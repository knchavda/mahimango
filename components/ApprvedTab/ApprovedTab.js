	import React from 'react';
	import { StyleSheet, Text, View,Image,ImageBackground,TextInput,TouchableHighlight,TouchableOpacity, ScrollView, BackHandler ,AsyncStorage, ToastAndroid  } from 'react-native';
import { NavigationActions } from "react-navigation";


import * as myConstClass from '../EnConstant';
import * as myAppConst from '../AppConstants';
import Loader from '../loader';
// import Moment from 'moment';
export default class ApprovedTab extends React.Component {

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
		this.navigatetotargetdetailnew = this.navigatetotargetdetailnew.bind(this);
	   }

		static navigationOptions = ({ navigation, screenProps }) => ({
                  //drawerLockMode: 'locked-closed'
});


		componentWillMount() {

    //BackHandler.addEventListener('hardwareBackPress', this.handleBackButtonClick);
           AsyncStorage.getItem(myAppConst.USER_ROLE).then((value) => {



						  this.setState ({user_role: value+""}, function(){
			                  console.log(this.state.user_role+"role");

                            }.bind(this));


					  }).done();
	AsyncStorage.getItem(myAppConst.USER_ID).then((value) => {



						  this.setState ({userId: value+""}, function(){
			                  //alert(this.state.full_code+"");
							  if(this.state.user_role == 8){
								this.getClaim();  
							  }
							  else{
								  console.log('ffffffffffffffffff');
                               this.getdata();
							  }

                            }.bind(this));


					  }).done();
}

navigatetotargetdetailnew(uniquer_id){
 this.props.route.navigation.navigate("BriefDetailsNew", {
name: "BriefDetailsNew",
//productdata:this.state.products,
 uniquer_id: uniquer_id,
});
}

async componentWillUnmount() {
	
   // BackHandler.removeEventListener('hardwareBackPress', this.handleBackButtonClick);
}


		handleBackButtonClick() {

    //this.props.navigation.goBack(null);
	//this.props.navigation.closeDrawer();


    return true;
}
getClaim(){
			 return fetch('https://mypledgeapp.com/getsalesclaimrequest/'+this.state.userId)
    .then((response) => response.json())
    .then((responseJson) => {
		this.setState({sdata:responseJson.data[0]['approved']})
		console.log(responseJson.data[0]['approved']);
	})

}

  getdata= ()=>{

	  this.setState({isLoading:true})
	 let urllocal = myAppConst.BASE_URL+'getclaimhistory/'+this.state.userId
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

						if(data.recieving_status == 1){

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

renderRow(){
	var data = this.state.sdata;
	if(data == undefined || data == null || data == ''){
		return(
							 <View
					 style = {{alignItems:'center', justifyContent:'center', height:400}}
					 >

					  <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 18,  height:25, marginTop: 70, fontFamily:'museo500-regular-webfont', textAlign:'center'}}>No result found</Text>

										 </View>
		)
		
	}
	else{
		return data.map((d,i)=>{
	return(
	
	<TouchableOpacity  key = {i}
						underlayColor='#eae6da'
							>
							 <View
								  style = {{flexDirection: 'row',height:160,  marginLeft:15, marginRight:15,

								  borderRadius:7, borderWidth: 0.5, borderColor: '#d3d3d3',
									position:'relative',
									shadowColor: '#e3e3e3',
									shadowOffset: { width: 1, height: 1 },
									shadowOpacity: 1,
									shadowRadius: 1,
									elevation: 1,
                                   marginTop:10,
								   justifyContent:'center',
								   

								  }}
								  >


									 <View
								      style = {{flexDirection: 'column', flex:8,
                                      paddingLeft:7, paddingRight:3,
									  justifyContent:'center',

									  }}
								       >
									   
									   <View
										  style = {{flexDirection: 'row' }}
										   >
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 13,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:10}}>Approved On:</Text>

									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 12,  height:25, marginTop: 11, fontFamily:'museo500-regular-webfont'}}>{d.approved_on}</Text>

										 </View>


										<View
										  style = {{flexDirection: 'row' }}
										   >
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 13,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:12}}>{myConstClass.claim_claimed_on}</Text>

									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 12,  height:25, marginTop: 13, fontFamily:'museo500-regular-webfont'}}>{d.date}</Text>

										 </View>

										 <View
										  style = {{flexDirection: 'row' }}
										   >
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 13,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:12}}>Price:</Text>

									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 12,  height:25, marginTop: 13, fontFamily:'museo500-regular-webfont' }}>{d.price}</Text>
										 </View>

										 


										 <View
										  style = {{flexDirection: 'row' }}
										   >
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 13,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:12}}>Description:</Text>

									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 12,  height:25, marginTop: 13, fontFamily:'museo500-regular-webfont',marginRight:3}}>{d.description}</Text>
										</View>




								</View>

								<View
								style = {{flex:2 ,alignSelf:'center', marginRight:12, alignItems:'center', }}
								>
								<Image
										  style = {{height:60, width:60, borderRadius:10}}
										 source={{uri:d.image}}
									 />

									

								</View>

						    </View>

				 </TouchableOpacity>
	)
		})
	}
		
	
}
	  render() {
		return (
		  <View style={styles.container}>

		      <Loader
         loading={this.state.isLoading} />

			 {this.state.user_role != 8 &&
				                 <View>
				{this.state.nodata &&

					 <View
					 style = {{alignItems:'center', justifyContent:'center', height:400}}
					 >

					  <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 18,  height:25, marginTop: 70, fontFamily:'museo500-regular-webfont', textAlign:'center'}}>No result found</Text>

										 </View>
				 }
				   </View>
				 
			 }



				 <ScrollView contentContainerStyle={styles.contentContainer}>

					 {this.state.user_role != 8 &&
                              <View>
							  
							   { this.state.claimarray.map((data, key) => (

									 <TouchableOpacity  onPress={this.navigatetotargetdetailnew.bind(this, data.target_unique_id)}
		 							key = {key}
		 							underlayColor='#eae6da'
		 							>
							 <View
								  style = {{flexDirection: 'row',height:160,  marginLeft:15, marginRight:15,

								  borderRadius:7, borderWidth: 1, borderColor: '#d3d3d3',


									shadowColor: '#e3e3e3',
									shadowOffset: { height: 3, width: 3 },
									shadowOpacity: 0.75,
									shadowRadius: 1,
									//elevation: 0.5,
									marginTop:10,

								  }}
								  >


									 <View
								      style = {{flexDirection: 'column', flex:8,
                                      paddingLeft:7, paddingRight:3,

									  }}
								       >

										<View
										  style = {{flexDirection: 'row' }}
										   >
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 13,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.claim_claimed_on}</Text>

									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 12,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont'}}>
											{/* {Moment.utc(data.claim_date*1000).parseZone().format('DD/MM/YY')} */}
											</Text>

										 </View>


										  <View
										  style = {{flexDirection: 'row' }}
										   >
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 13,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.recieve_date}</Text>

									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 12,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont'}}>
											{/* {Moment.utc(data.recieving_date*1000).parseZone().format('DD/MM/YY')} */}
											</Text>
										</View>




										 <View
										  style = {{flexDirection: 'row' }}
										   >
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 13,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.claim_price}</Text>

									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 12,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont' }}>{data.total_points}</Text>
										 </View>



										 <View
										  style = {{flexDirection: 'row' }}
										   >
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 13,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.Level}</Text>

									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 12,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont'}}>{data.target_level}</Text>
										</View>



										 <View
										  style = {{flexDirection: 'row' }}
										   >
										  <Text style={{ marginLeft: 3, color:'#000', fontSize: 13,  fontFamily:'museo700-regular-webfont' ,height:25,marginTop:7}}>{myConstClass.claim_status}</Text>

									     <Text style={{ marginLeft: 5, textAlign:'left',color:'#565656', fontSize: 12,  height:25, marginTop: 8, fontFamily:'museo500-regular-webfont'}}>{data.recieving_status == 1? 'Approved':'Pending'}</Text>
										</View>


								</View>
							<View
								style = {{flex:2 ,alignSelf:'center', marginRight:7, marginRight:20, alignItems:'center', }}
								>
								 <Image
										  style = {{height:60, width:60, borderRadius:10}}
										 source={{uri:data.reward_image}}
									 />

									  <Text style={{  textAlign:'left',color:'#565656', fontSize: 13, marginTop:5, fontFamily:'museo500-regular-webfont', }}>{data.reward_header}</Text>

								</View>

						    </View>

				 </TouchableOpacity>


							 ))}
             </View>
	  }
	  {this.state.user_role == 8 &&
	  <View>
	  {this.renderRow()}
	   </View>
	  }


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
