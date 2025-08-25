<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoaddorder}>
					  <View style={st.mnuv}>
						  
						  <View style={{alignItems:'center',justifyContent:'center'}}>
						  
						   <Text style={st.mtxt}>{myConstClass.add_order}</Text>
						   
						   </View>
				  </View>
			</TouchableOpacity>
			
			
			<View style={{height:10}}></View>
			  
			  
<TouchableOpacity activeOpacity={.5} onPress={this.navigatetodispatcHistory}>
				 	  <View style={st.mnuv}>
						   
						  <View style={{alignItems:'center',justifyContent:'center'}}>
						
						  <Text style={st.mtxt}>{myConstClass.dispatch_history}</Text>
						 
						   </View>
				  </View>
			</TouchableOpacity>
			
			<View style={{height:10}}></View>
			
			
			  <TouchableOpacity activeOpacity={.5} onPress={ this.navigateToQrScanner}>
				 	  <View style={st.mnuv}>
						  
						  <View style={{alignItems:'center',justifyContent:'center'}}>
						
						  <Text style={st.mtxt}>{myConstClass.scan_code}</Text>
						 
						   </View>
				  </View>
			</TouchableOpacity>
			
			
			
			<View style={{height:10,}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoFeedback}>
				 	  <View style={st.mnuv}>
						  
						  <View style={{alignItems:'center',justifyContent:'center'}}>
						
						  <Text style={st.mtxt}>{myConstClass.feedback}</Text>
						 
						   </View>
				  </View>
			</TouchableOpacity>
			
			<View style={{height:10, }}></View>
			 
		  <TouchableOpacity activeOpacity={.5} onPress={this.navigateToAddClaim}>
				  <View style={st.mnuv}>
						  
						  <View style={{alignItems:'center',justifyContent:'center'}}>
						
						   <Text style={st.mtxt}>{myConstClass.add_claim_title}</Text>
						  
						   </View>
				  </View>
			</TouchableOpacity>
			
			
			<View style={{height:10}}></View>
			
			
			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoretailerlist}>
				 	  <View style={st.mnuv}>
						   
						  <View style={{alignItems:'center',justifyContent:'center'}}>
						
						  <Text style={st.mtxt}>{myConstClass.retailer_list}</Text>
						 
						   </View>
				  </View>
			</TouchableOpacity>
			
			
				  <View style={{flex: 1, flexDirection:'column', alignItems:'center', justifyContent:'center',marginTop:15}}>
						<Text style={{textAlign:'center', color:'#525252',fontSize:14,fontFamily:'museo700-regular-webfont',  }}>25 December 2018</Text>
						
						
						<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoaddorder}>
					  <View style={st.mnuv}>
						  
						  <View style={{alignItems:'center',justifyContent:'center'}}>
						  
						   <Text style={st.mtxt}>{myConstClass.add_order}</Text>
						   
						   </View>
				  </View>
			</TouchableOpacity>
			
			
			<View style={{height:10}}></View>
			  <TouchableOpacity activeOpacity={.5} onPress={this.navigatetoscreeenorderhist}>
				 	  <View style={st.mnuv}>
						   
						  <View style={{alignItems:'center',justifyContent:'center'}}>
						
						  <Text style={st.mtxt}>{myConstClass.order_history}</Text>
						 
						   </View>
				  </View>
			</TouchableOpacity>
			
			
			<View style={{height:10, }}></View>
			 
		  <TouchableOpacity activeOpacity={.5} onPress={this.navigateToAddClaim}>
				  <View style={st.mnuv}>
						  
						  <View style={{alignItems:'center',justifyContent:'center'}}>
						
						   <Text style={st.mtxt}>{myConstClass.add_claim_title}</Text>
						  
						   </View>
				  </View>
			</TouchableOpacity>
			
			
			
			<View style={{height:10}}></View>
			
			
			  <TouchableOpacity activeOpacity={.5} onPress={ this.navigateToQrScanner}>
				 	  <View style={st.mnuv}>
						  
						  <View style={{alignItems:'center',justifyContent:'center'}}>
						
						  <Text style={st.mtxt}>{myConstClass.scan_code}</Text>
						 
						   </View>
				  </View>
			</TouchableOpacity>
			
			
			{this.state.user &&
												<View style={{padding: 10}}>
												<Text>You signed in</Text>
												<Button
												onPress={this.onSignOut}
												title="Sign out"
												/>
												</View>
								}
								
								 {this.state.confirmationResult  &&
								<View>
							<Text style={styles.phonetext} >
								Verification Code
							</Text>
							<TextInput
						  style={styles.inpTextPhoneNumber}
						  value={this.state.code}
                         onChangeText={this.onCodeChange}
                         keyboardType="numeric"
                         placeholder="Code from SMS"
						  />
						  <TouchableHighlight
									  style={styles.submit}
									  onPress={this.onSignIn}
									  underlayColor='#ba2123'>
										<Text style={styles.submitText}>{myConstClass.login}</Text>
						 </TouchableHighlight>
						 </View>
								
								}