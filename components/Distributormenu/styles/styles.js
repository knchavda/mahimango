'use strict';

var React = require('react-native');
import {
 Dimensions
 } from 'react-native';
const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;

var {
  StyleSheet,
} = React;

module.exports = StyleSheet.create({
container:{
	flex:4,
	alignSelf: 'stretch',
	backgroundColor: '#fab003',
	marginTop:22,
	borderWidth:1,
	borderColor:'#fab003',
	borderTopRightRadius:7,
	paddingLeft:12,
	//height:height-140,
	
	
},
header:{
	flex:3,
	//borderWidth:1,
//	borderColor:'#C0C0C0',
	justifyContent: 'center',
	paddingTop:16,
	paddingBottom:16,
	//paddingLeft:10
	
},
mtxt:{
	color:'#000',fontSize:14, fontFamily:'museo500-regular-webfont'
},
mnuv:{
	flexDirection:'row',borderBottomWidth:0.5,borderColor:'#d49502',paddingTop:8,paddingBottom:22,paddingLeft:8
},
mn:{
	flexDirection:'row',borderBottomWidth:0.5,borderColor:'#d49502',paddingBottom:5,paddingLeft:8
},
closeView:{
	flexDirection:'row',flex:1,alignItems:'center',
	paddingTop:10,paddingBottom:10,borderBottomWidth:0.5,
	borderColor:'#d49502',paddingLeft:4
}



});
