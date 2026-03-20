rs.initiate({
	  _id: "rs",
	  members: [
		      { _id: 0, host: "mongo1:27017" },
		      { _id: 1, host: "mongo2:27017" },
		      { _id: 2, host: "mongo3:27017" }
		    ]
});


// Waiting Initialize (10 seconds)
 sleep(10000);
//  switchign to flexiwan database 
db = db.getSiblingDB('flexiwan');

// Insert Default Notification Settings to flexiwan database
// If this Default notifications settings is missing, organization creation will be failed.. 
db.notifications.insertOne({
	name: "Default notifications settings",
	rules: {
		'Device connection': {},
		'Running router': {},
		'Link/Tunnel round trip time': {},
		'Link/Tunnel default drop rate': {},
		'Device memory usage': {},
		'Hard drive usage': {},
		Temperature: {},
		'Software update': {},
		'Internet connection': {},
		'Link status': {},
		'Missing interface ip': {},
		'Tunnel connection': {},
		'Pending tunnel': {},
		'Failed self-healing': {},
		'Static route state': {}
	},
	signedToCritical: [],
	signedToWarning: [],
	signedToDaily: [],
	webHookSettings: {webhookURL: "", sendCriticalAlerts: false},
})
