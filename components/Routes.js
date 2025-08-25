import React, { Component } from "react";
import { AppRegistry, AsyncStorage} from "react-native";
import { createAppContainer } from 'react-navigation';
import { createStackNavigator} from 'react-navigation-stack';
import { createDrawerNavigator,DrawerActions} from 'react-navigation-drawer';
import DrawerMenu from "./menu/menu";

import Splash from './Splash/Splash'
import Login from './Login/Login'
import Verification from './Verification/Verification'
import HomeScreen from './Home/HomeScreen'
import HomeScreenNew from './HomeScreenNew/HomeScreenNew'
import Notification from './Notifications/Notifications'

import Profile from './Profile/ProfileScreen'
import ProfileSales from './ProfileSales/ProfileScreenSales'

import OrderHistory from './OrderHistory/OrderHistory'
import ArchiveOrder from './ArchiveOrder/ArchiveOrder'

import QrCodeScanner from './QrCodeScanner/QrCodeScanner'

import TargetHistory from './TargetHistory/TargetHistory'
import Feedback from './Feedback/Feedback'
import PlaceOrder from './PlaceOrder/PlaceOrder'
import PlaceOrderNew from './PlaceOrderNew/PlaceOrderNew'

import BriefDetailsNew from './BriefDetailsNew/BriefDetailsNew'

import AddKaryanaStore from './AddKaryanaStore/AddkaryanaStore'

import EditProfile from './EditProfile/EditProfile'

import DispatchHistory from './DispatchHistory/DispatchHistory'

import RetailerList from './RetailerList/RetailerList'

import OrderHistoryRetailer from './OrderHistoryRetailer/OrderHistoryRetailer'

import ProfileRetailer from './ProfileRetailer/ProfileScreenRetailer'

import AddClaim from './AddClaim/AddClaim'

import AddCustomer from './AddCustomer/AddCustomer'
import ClaimDetail from './ClaimDetails/ClaimDetail'
import ApprovedTab from './ApprvedTab/ApprovedTab'
import FieldMap from './FieldMap/Fieldmap'
import HomeScreenSales from './HomeScreenSales/HomeScreenSales'
import EditProfileSales from './EditProfileSales/EditProfileSale'

import PendingOrders from './PendingOrders/PendingOrders'
import PendingOrdersRetailers from './PendingOrdersRetailers/PendingOrdersRetailers'
import QRHistory from './QRHistory/QRHistory'
import QRHistoryRetailer from './QRHistoryRetailer/QRHistoryRetailer'
import PendingDispatchOrders from './PendingDispatchOrders/PendingDispatchOrders'
import maphistory from './FieldMapOlddata/FieldMapold'
import ViewMap from './FieldMapOlddata/ViewMap'

import EditProfileDistributor from './EditProfileDistributor/EditProfileDistributor'

import PlaceOrderDist from './PlaceOrderDist/PlaceOrderDist'



import * as myAppConst from './AppConstants';


import FieldMapHistory from './FieldMapHistory/FieldMapHistory'

import DistributorPlaceOrderNew from './DistributorPlaceOrderNew/DistributorPlaceOrderNew'

import AddKaryanaStoreDispatchHistory from './AddKaryanaStoreDispatchHistory/AddKaryanaStoreDispatchHistory'

import OrderHistorySales from './OrderHistorySales/OrderHistorySales'
import AddCustomerNew from './AddCustomerNew/AddCustomerNew'
import UpdateUserList from './UpdateUserList/UpdateUserList'
import DetailRetailer from './DetailRetailer/DetailRetailer'

import UpdateOrder from './UpdateOrder/UpdateOrder'

import Catalog from './Catalog/Catalog'

import RetailerListSales from './RetailerListSales/RetailerListSales'
import TargetDetails from './TargetDetails/TargetDetails'
import ProductDetails from './ProductDetails/ProductDetails'

import OrderDetails from './OrderDetails/OrderDetails'
import UpdateOrderListingCf from './UpdateOrderListingCf/UpdateOrderListingCf'
import UpdatePlaceOrderCf from './UpdatePlaceOrderCf/UpdatePlaceOrderCf'

import TargetDetailsComplete from './TargetDetailsComplete/TargetDetailsComplete'

import UpdatePlaceOrderDispatch from './UpdatePlaceOrderDispatch/UpdatePlaceOrderDispatch'
import UpdateOrderListingDispatchcf from './UpdateOrderListingDispatchcf/UpdateOrderListingDispatchcf'
import TargetDetailsNew from './TargetDetailsNew/TargetDetailsNew'

import TermsConditions from './TermsConditions/TermsConditions'
import Placeorderverification from './Placeorderverification/Placeorderverification'




 const Drawer2 = createDrawerNavigator(
  {


		HomeScreen: { screen: HomeScreen },



  },

   {
							 contentComponent: DrawerMenu,
							 drawerWidth: 190,
							drawerBackgroundColor: "transparent",





  } );

  const Drawer3 = createDrawerNavigator(
  {



		HomeScreenSales:{screen: HomeScreenSales},

  },



   {


							 contentComponent: DrawerMenu,
							 drawerWidth: 190,
							drawerBackgroundColor: "transparent",





  }
  );


const Drawer1 = createDrawerNavigator(
  {
		// viewContest: { screen: viewContest },
		//contestP: { screen: contestP },
		 //Verification: { screen: Verification },

		 HomeScreenNew: { screen: HomeScreenNew },



  },



   {
	   	 contentComponent: DrawerMenu,
							 drawerWidth: 190,
							drawerBackgroundColor: "transparent",





  }
);
const NavStack = createStackNavigator({


   	// HomeScreen: { screen: HomeScreen },

	 Login: { screen: Login },



	Profile: { screen: Profile },
	ProfileSales:{screen: ProfileSales},
	ProfileRetailer:{screen: ProfileRetailer},


		Verification: { screen: Verification },
		Drawer1: { screen: Drawer1 },
		Drawer2: { screen: Drawer2 },
		Drawer3: { screen: Drawer3 },


		Notification:{screen: Notification},
		OrderHistory:{screen: OrderHistory},
		QrCodeScanner:{screen: QrCodeScanner},

		TargetHistory:{screen: TargetHistory},
		Feedback:{screen: Feedback},
		PlaceOrder:{screen: PlaceOrder},
		AddKaryanaStore:{screen: AddKaryanaStore},
		EditProfile:{screen: EditProfile},
		ArchiveOrder:{screen: ArchiveOrder},
    BriefDetailsNew:{screen: BriefDetailsNew},

		DispatchHistory:{screen: DispatchHistory},
		RetailerList:{screen: RetailerList},

		OrderHistoryRetailer:{screen: OrderHistoryRetailer},

		AddClaim:{screen: AddClaim},

		AddCustomer:{screen: AddCustomer},

		ClaimDetail:{screen: ClaimDetail},
		ApprovedTab:{screen:ApprovedTab},
		FieldMap:{screen:FieldMap},
		FieldMapHistory:{screen: FieldMapHistory},
		OrderHistorySales:{screen: OrderHistorySales},


	EditProfileSales:{ screen: EditProfileSales },
	EditProfileDistributor:{ screen: EditProfileDistributor },
  PendingOrders:{ screen: PendingOrders },
  PendingOrdersRetailers:{ screen: PendingOrdersRetailers },
  QRHistory:{ screen: QRHistory },
  PendingDispatchOrders: { screen: PendingDispatchOrders },
  QRHistoryRetailer: { screen: QRHistoryRetailer },
	PlaceOrderNew:{ screen: PlaceOrderNew },
	PlaceOrderDist:{ screen: PlaceOrderDist },

		DistributorPlaceOrderNew:{ screen: DistributorPlaceOrderNew },

		AddKaryanaStoreDispatchHistory:{ screen: AddKaryanaStoreDispatchHistory },
		Catalog:{ screen: Catalog },

		AddCustomerNew:{ screen: AddCustomerNew },

		UpdateUserList:{ screen: UpdateUserList},

		DetailRetailer:{ screen: DetailRetailer},

		UpdateOrder:{ screen: UpdateOrder},

		RetailerListSales:{ screen: RetailerListSales},
		TargetDetails:{ screen: TargetDetails},
		ProductDetails:{ screen: ProductDetails},

		OrderDetails:{ screen: OrderDetails},

		UpdateOrderListingCf:{ screen: UpdateOrderListingCf},

		UpdatePlaceOrderCf:{ screen: UpdatePlaceOrderCf},
		TargetDetailsComplete:{ screen: TargetDetailsComplete},
		UpdatePlaceOrderDispatch:{ screen: UpdatePlaceOrderDispatch},
		UpdateOrderListingDispatchcf:{ screen: UpdateOrderListingDispatchcf},
		TargetDetailsNew:{ screen: TargetDetailsNew},
		TermsConditions:{ screen: TermsConditions},
		Placeorderverification:{ screen: Placeorderverification},
		maphistory:{ screen: maphistory},
		ViewMap:{ screen: ViewMap}


},
{
    headerMode: 'none',
});

const Drawer = createAppContainer(NavStack);
export default Drawer;
