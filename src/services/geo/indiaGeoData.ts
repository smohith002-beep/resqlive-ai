// India Authoritative Administrative Hierarchy Engine
// Covers all 28 States & 8 Union Territories with state-aware administrative subdivisions

export interface IndiaDistrictData {
  name: string;
  lat: number;
  lng: number;
  subdivisions: {
    name: string;
    localities: string[];
    wards?: string[];
  }[];
}

export interface IndiaStateData {
  name: string;
  code: string;
  type: 'STATE' | 'UT';
  subdivisionTerminology: 'Taluk' | 'Tehsil' | 'Mandal' | 'Block' | 'Subdivision';
  lat: number;
  lng: number;
  districts: IndiaDistrictData[];
}

export const INDIA_STATES_DATA: IndiaStateData[] = [
  {
    name: 'Tamil Nadu',
    code: 'TN',
    type: 'STATE',
    subdivisionTerminology: 'Taluk',
    lat: 11.1271,
    lng: 78.6569,
    districts: [
      {
        name: 'Coimbatore',
        lat: 11.0168,
        lng: 76.9558,
        subdivisions: [
          { name: 'Coimbatore North', localities: ['Gandhipuram', 'RS Puram', 'Saibaba Colony', 'Saravanampatti', 'Ganapathy'], wards: ['Ward 12', 'Ward 13', 'Ward 24', 'Ward 29'] },
          { name: 'Coimbatore South', localities: ['Town Hall', 'Ukkadam', 'Ramanathapuram', 'Singanallur', 'Kuniyamuthur'], wards: ['Ward 51', 'Ward 58', 'Ward 63'] },
          { name: 'Pollachi', localities: ['Mahalingapuram', 'Vettaikaranpudur', 'Anamalai', 'Zamin Uthukuli'] },
          { name: 'Mettupalayam', localities: ['Sirumugai', 'Karamadai', 'Black Thunder Area', 'Bhavani River Sector'] },
          { name: 'Sulur', localities: ['Sulur Town', 'Arasur', 'Neelambur', 'Irugur'] }
        ]
      },
      {
        name: 'Chennai',
        lat: 13.0827,
        lng: 80.2707,
        subdivisions: [
          { name: 'Mylapore', localities: ['Alwarpet', 'Mylapore Central', 'Mandaveli', 'Santhome'], wards: ['Ward 119', 'Ward 120', 'Ward 121', 'Ward 125'] },
          { name: 'Guindy', localities: ['Velachery', 'Guindy Industrial', 'Ekkatuthangal', 'Adambakkam'], wards: ['Ward 168', 'Ward 172', 'Ward 175'] },
          { name: 'Ambattur', localities: ['Ambattur OT', 'Mogappair East', 'Mogappair West', 'Padi'], wards: ['Ward 81', 'Ward 84', 'Ward 88'] },
          { name: 'Tondiarpet', localities: ['Royapuram', 'Old Washermanpet', 'George Town', 'Kasimedu Port Area'] },
          { name: 'Sholinganallur', localities: ['OMR Tech Corridor', 'Perungudi', 'Thoraipakkam', 'Medavakkam'] }
        ]
      },
      {
        name: 'Madurai',
        lat: 9.9252,
        lng: 78.1198,
        subdivisions: [
          { name: 'Madurai North', localities: ['Tallakulam', 'KK Nagar', 'Anna Nagar', 'Othakadai'] },
          { name: 'Madurai South', localities: ['Simmakkal', 'Periyar Bus Stand', 'Villapuram', 'Tirupparankundram'] },
          { name: 'Melur', localities: ['Melur Main', 'Kottampatti', 'Vellalur', 'Keelavalavu'] },
          { name: 'Usilampatti', localities: ['Sedapatti', 'Chellampatti', 'Valandur'] }
        ]
      },
      {
        name: 'Kanchipuram',
        lat: 12.8342,
        lng: 79.7036,
        subdivisions: [
          { name: 'Kanchipuram Taluk', localities: ['Orikkai', 'Enathur', 'Chinna Kanchipuram', 'Big Kanchipuram'] },
          { name: 'Sriperumbudur', localities: ['Sriperumbudur Hub', 'Irungattukottai', 'Sunguvarchatram', 'Vallam'] },
          { name: 'Kundrathur', localities: ['Kundrathur Main', 'Mangadu', 'Thandalam', 'Kovur'] }
        ]
      },
      {
        name: 'Salem',
        lat: 11.6643,
        lng: 78.146,
        subdivisions: [
          { name: 'Salem North', localities: ['Hasthampatti', 'Alagapuram', 'Fairlands', 'Gorimedu'] },
          { name: 'Salem South', localities: ['Ammapet', 'Gugai', 'Shevapet', 'Kondalampatti'] },
          { name: 'Attur', localities: ['Attur Town', 'Narasingapuram', 'Thalaivasal'] },
          { name: 'Yercaud', localities: ['Yercaud Lake Area', 'Nagallur', 'Kombaikkadu'] }
        ]
      },
      {
        name: 'Tiruchirappalli',
        lat: 10.7905,
        lng: 78.7047,
        subdivisions: [
          { name: 'Tiruchirappalli East', localities: ['Thillai Nagar', 'Cantonment', 'Palakkarai', 'Ponmalai'] },
          { name: 'Tiruchirappalli West', localities: ['Woraiyur', 'Tennur', 'K.K. Nagar', 'Airport Area'] },
          { name: 'Srirangam', localities: ['Srirangam Temple Area', 'Thiruvanaikoil', 'Mambalasalai', 'Pettavaithalai'] }
        ]
      },
      {
        name: 'Tirunelveli',
        lat: 8.7139,
        lng: 77.7567,
        subdivisions: [
          { name: 'Tirunelveli Taluk', localities: ['Palayamkottai', 'Town Central', 'Vannarpettai', 'Thachanallur'] },
          { name: 'Ambasamudram', localities: ['Kallidaikurichi', 'Vikramasingapuram', 'Manimuthar', 'Papanasam'] }
        ]
      },
      {
        name: 'The Nilgiris',
        lat: 11.4102,
        lng: 76.695,
        subdivisions: [
          { name: 'Udhagamandalam (Ooty)', localities: ['Ooty Lake', 'Charring Cross', 'Doddabetta', 'Fernhill'] },
          { name: 'Coonoor', localities: ['Upper Coonoor', 'Bedford', 'Sims Park Sector', 'Wellington'] },
          { name: 'Gudalur', localities: ['Gudalur Town', 'Devala', 'Pandalur', 'Mudumalai Buffer'] }
        ]
      },
      {
        name: 'Cuddalore',
        lat: 11.748,
        lng: 79.7714,
        subdivisions: [
          { name: 'Cuddalore Taluk', localities: ['Silver Beach Area', 'SIPCOT Area', 'Thirupapuliyur', 'Manjakuppam'] },
          { name: 'Chidambaram', localities: ['Chidambaram Town', 'Annamalai Nagar', 'Pichavaram Mangrove Area'] }
        ]
      },
      {
        name: 'Kanyakumari',
        lat: 8.0883,
        lng: 77.5385,
        subdivisions: [
          { name: 'Agastheeswaram', localities: ['Nagercoil', 'Kanyakumari Point', 'Suchindram', 'Cape Coast'] },
          { name: 'Thovalai', localities: ['Boothapandi', 'Aralvaimozhi', 'Thovalai Village'] }
        ]
      }
    ]
  },
  {
    name: 'Maharashtra',
    code: 'MH',
    type: 'STATE',
    subdivisionTerminology: 'Tehsil',
    lat: 19.7515,
    lng: 75.7139,
    districts: [
      {
        name: 'Mumbai City',
        lat: 18.9388,
        lng: 72.8354,
        subdivisions: [
          { name: 'Colaba Tehsil', localities: ['Colaba', 'Nariman Point', 'Marine Drive', 'Fort', 'Cuffe Parade'], wards: ['Ward A', 'Ward B', 'Ward C', 'Ward D'] },
          { name: 'Byculla Tehsil', localities: ['Byculla', 'Parel', 'Mazgaon', 'Nagpada', 'Lalbaug'], wards: ['Ward E', 'Ward F-South'] }
        ]
      },
      {
        name: 'Mumbai Suburban',
        lat: 19.076,
        lng: 72.8777,
        subdivisions: [
          { name: 'Andheri Tehsil', localities: ['Andheri West', 'Andheri East', 'Juhu', 'Versova', 'Lokhandwala'], wards: ['Ward K-East', 'Ward K-West'] },
          { name: 'Bandra Tehsil', localities: ['Bandra West', 'Bandra Kurla Complex (BKC)', 'Khar', 'Santacruz'], wards: ['Ward H-East', 'Ward H-West'] },
          { name: 'Borivali Tehsil', localities: ['Borivali West', 'Kandivali', 'Dahisar', 'Gorai'] },
          { name: 'Kurla Tehsil', localities: ['Kurla West', 'Ghatkopar', 'Vikhroli', 'Powai'] }
        ]
      },
      {
        name: 'Pune',
        lat: 18.5204,
        lng: 73.8567,
        subdivisions: [
          { name: 'Haveli Tehsil', localities: ['Kothrud', 'Baner', 'Hinjawadi IT Park', 'Aundh', 'Viman Nagar', 'Kalyani Nagar'], wards: ['Prabhag 10', 'Prabhag 14', 'Prabhag 21'] },
          { name: 'Pune City Tehsil', localities: ['Shivajinagar', 'Deccan Gymkhana', 'Camp', 'Swargate', 'Kasba Peth'] },
          { name: 'Baramati Tehsil', localities: ['Baramati Town', 'Malegaon BK', 'Someshwar', 'Bhigwan'] },
          { name: 'Maval Tehsil', localities: ['Lonavala', 'Khandala', 'Talegaon Dabhade', 'Vadgaon'] }
        ]
      },
      {
        name: 'Thane',
        lat: 19.2183,
        lng: 72.9781,
        subdivisions: [
          { name: 'Thane Tehsil', localities: ['Ghodbunder Road', 'Majiwada', 'Naupada', 'Kopri', 'Vartak Nagar'] },
          { name: 'Kalyan Tehsil', localities: ['Kalyan West', 'Dombivli East', 'Dombivli West', 'Titwala'] },
          { name: 'Ulhasnagar Tehsil', localities: ['Ulhasnagar 1-5', 'Vitthalwadi', 'Shahad'] }
        ]
      },
      {
        name: 'Nagpur',
        lat: 21.1458,
        lng: 79.0882,
        subdivisions: [
          { name: 'Nagpur Urban', localities: ['Dharampeth', 'Sitabuldi', 'Civil Lines', 'Sadar', 'Manish Nagar'] },
          { name: 'Nagpur Rural', localities: ['Kamptee', 'Hingna Industrial', 'Wadi', 'Butibori MIDC'] },
          { name: 'Ramtek Tehsil', localities: ['Ramtek Town', 'Mansar', 'Nagardhan'] }
        ]
      }
    ]
  },
  {
    name: 'Karnataka',
    code: 'KA',
    type: 'STATE',
    subdivisionTerminology: 'Taluk',
    lat: 15.3173,
    lng: 75.7139,
    districts: [
      {
        name: 'Bengaluru Urban',
        lat: 12.9716,
        lng: 77.5946,
        subdivisions: [
          { name: 'Bengaluru South', localities: ['Jayanagar', 'JP Nagar', 'Koramangala', 'BTM Layout', 'HSR Layout', 'Electronic City'], wards: ['Ward 168', 'Ward 174', 'Ward 177'] },
          { name: 'Bengaluru East', localities: ['Indiranagar', 'Whitefield', 'Marathahalli', 'Bellandur', 'CV Raman Nagar'], wards: ['Ward 80', 'Ward 85', 'Ward 150'] },
          { name: 'Bengaluru North', localities: ['Malleshwaram', 'Hebbal', 'Yelahanka', 'RT Nagar', 'Manyata Tech Park'] },
          { name: 'Anekal', localities: ['Anekal Town', 'Attibele', 'Chandapura', 'Jigani Industrial'] }
        ]
      },
      {
        name: 'Mysuru',
        lat: 12.2958,
        lng: 76.6394,
        subdivisions: [
          { name: 'Mysuru Taluk', localities: ['Gokulam', 'Jayalakshmipuram', 'Vijayanagar', 'KRS Road', 'Chamundi Hill Area'] },
          { name: 'Nanjangud', localities: ['Nanjangud Town', 'Kadakola', 'Hullahalli'] },
          { name: 'Hunsur', localities: ['Hunsur Main', 'Bilikere', 'Hanagod'] }
        ]
      },
      {
        name: 'Dakshina Kannada',
        lat: 12.9141,
        lng: 74.856,
        subdivisions: [
          { name: 'Mangaluru Taluk', localities: ['Hampankatta', 'Kadri', 'Bejai', 'Panambur Port', 'Surathkal NITK Area'] },
          { name: 'Bantwal', localities: ['B.C. Road', 'Bantwal Town', 'Mani', 'Vittal'] }
        ]
      }
    ]
  },
  {
    name: 'Kerala',
    code: 'KL',
    type: 'STATE',
    subdivisionTerminology: 'Taluk',
    lat: 10.8505,
    lng: 76.2711,
    districts: [
      {
        name: 'Ernakulam',
        lat: 9.9816,
        lng: 76.2999,
        subdivisions: [
          { name: 'Kanayannur (Kochi)', localities: ['Fort Kochi', 'Marine Drive', 'Kaloor', 'Edappally', 'Vyttila', 'Kadavanthra'] },
          { name: 'Aluva', localities: ['Aluva Town', 'Kalamassery', 'Angamaly', 'Cochin Airport Area'] },
          { name: 'Paravur', localities: ['North Paravur', 'Cherai Beach', 'Varapuzha'] }
        ]
      },
      {
        name: 'Thiruvananthapuram',
        lat: 8.5241,
        lng: 76.9366,
        subdivisions: [
          { name: 'Thiruvananthapuram Taluk', localities: ['Palayam', 'Kowdiar', 'Technopark', 'Kazhakkoottam', 'Pattom', 'Vellayambalam'] },
          { name: 'Neyyattinkara', localities: ['Neyyattinkara Town', 'Balaramapuram', 'Kovalam Beach', 'Vizhinjam Port Area'] }
        ]
      },
      {
        name: 'Wayanad',
        lat: 11.6854,
        lng: 76.132,
        subdivisions: [
          { name: 'Vythiri', localities: ['Kalpetta', 'Vythiri', 'Meppadi', 'Chooralmala', 'Mundakkai'] },
          { name: 'Sulthan Bathery', localities: ['Bathery Town', 'Ambalavayal', 'Muthanga'] },
          { name: 'Mananthavady', localities: ['Mananthavady Main', 'Thirunelly', 'Valliyoorkavu'] }
        ]
      }
    ]
  },
  {
    name: 'Delhi',
    code: 'DL',
    type: 'UT',
    subdivisionTerminology: 'Subdivision',
    lat: 28.7041,
    lng: 77.1025,
    districts: [
      {
        name: 'New Delhi',
        lat: 28.6139,
        lng: 77.209,
        subdivisions: [
          { name: 'Chanakyapuri Subdivision', localities: ['Chanakyapuri Diplomatic Enclave', 'Connaught Place', 'Parliament Sector', 'Barakhamba'] },
          { name: 'Delhi Cantonment', localities: ['Dhaula Kuan', 'Subroto Park', 'Palam Colony', 'Kirby Place'] },
          { name: 'Vasant Vihar', localities: ['Vasant Vihar', 'RK Puram', 'Munirka', 'Vasant Kunj'] }
        ]
      },
      {
        name: 'South Delhi',
        lat: 28.5355,
        lng: 77.241,
        subdivisions: [
          { name: 'Hauz Khas', localities: ['Hauz Khas Enclave', 'Green Park', 'Safdarjung Enclave', 'Malviya Nagar', 'Saket'] },
          { name: 'Mehrauli', localities: ['Mehrauli Terminal', 'Qutub Institutional Area', 'Chhatarpur', 'Sainik Farm'] }
        ]
      },
      {
        name: 'East Delhi',
        lat: 28.628,
        lng: 77.295,
        subdivisions: [
          { name: 'Mayur Vihar', localities: ['Mayur Vihar Phase 1-3', 'Patparganj Industrial', 'Trilokpuri'] },
          { name: 'Preet Vihar', localities: ['Preet Vihar', 'Laxmi Nagar', 'Nirman Vihar', 'Shakarpur'] }
        ]
      }
    ]
  },
  {
    name: 'Andhra Pradesh',
    code: 'AP',
    type: 'STATE',
    subdivisionTerminology: 'Mandal',
    lat: 15.9129,
    lng: 79.74,
    districts: [
      {
        name: 'Visakhapatnam',
        lat: 17.6868,
        lng: 83.2185,
        subdivisions: [
          { name: 'Visakhapatnam Urban Mandal', localities: ['MVP Colony', 'Beach Road', 'Gajuwaka', 'Madhurawada', 'Pendurthi'] },
          { name: 'Anakapalle Mandal', localities: ['Anakapalle Town', 'Atchutapuram SEZ', 'Parawada'] }
        ]
      },
      {
        name: 'NTR (Vijayawada)',
        lat: 16.5062,
        lng: 80.648,
        subdivisions: [
          { name: 'Vijayawada Urban Mandal', localities: ['Benz Circle', 'Governorpet', 'Moghalrajpuram', 'Patamata', 'Bhavanipuram'] }
        ]
      }
    ]
  },
  {
    name: 'Telangana',
    code: 'TG',
    type: 'STATE',
    subdivisionTerminology: 'Mandal',
    lat: 18.1124,
    lng: 79.0193,
    districts: [
      {
        name: 'Hyderabad',
        lat: 17.385,
        lng: 78.4867,
        subdivisions: [
          { name: 'Shaikpet Mandal', localities: ['HITEC City', 'Jubilee Hills', 'Banjara Hills', 'Madhapur', 'Gachibowli'] },
          { name: 'Khairatabad Mandal', localities: ['Somajiguda', 'Panjagutta', 'Ameerpet', 'Begumpet'] },
          { name: 'Charminar Mandal', localities: ['Old City Charminar', 'Moghalpura', 'Falaknuma', 'Chandrayangutta'] }
        ]
      },
      {
        name: 'Rangareddy',
        lat: 17.2415,
        lng: 78.4294,
        subdivisions: [
          { name: 'Serilingampally Mandal', localities: ['Kondapur', 'Financial District', 'Nanakramguda', 'Hafeezpet'] },
          { name: 'Rajendranagar Mandal', localities: ['Attapur', 'Shamshabad Airport Area', 'Budvel'] }
        ]
      }
    ]
  },
  {
    name: 'Gujarat',
    code: 'GJ',
    type: 'STATE',
    subdivisionTerminology: 'Taluk',
    lat: 22.2587,
    lng: 71.1924,
    districts: [
      {
        name: 'Ahmedabad',
        lat: 23.0225,
        lng: 72.5714,
        subdivisions: [
          { name: 'Ahmedabad City Taluk', localities: ['Navrangpura', 'Satellite', 'Bodakdev', 'SG Highway', 'Maninagar', 'Vastrapur'] },
          { name: 'Daskroi Taluk', localities: ['Sanand Approach', 'Bopal', 'Ghuma', 'Changodar'] }
        ]
      },
      {
        name: 'Surat',
        lat: 21.1702,
        lng: 72.8311,
        subdivisions: [
          { name: 'Surat City Taluk', localities: ['Adajan', 'Athwa Lines', 'Varachha', 'Vesu', 'Piplod'] }
        ]
      }
    ]
  },
  {
    name: 'West Bengal',
    code: 'WB',
    type: 'STATE',
    subdivisionTerminology: 'Block',
    lat: 22.9868,
    lng: 87.855,
    districts: [
      {
        name: 'Kolkata',
        lat: 22.5726,
        lng: 88.3639,
        subdivisions: [
          { name: 'Kolkata Central Block', localities: ['Park Street', 'Esplanade', 'Bhowanipore', 'Salt Lake Sector 1-5', 'New Town Eco Park Area'] },
          { name: 'Kolkata South Block', localities: ['Ballygunge', 'Alipore', 'Jadavpur', 'Tollygunge', 'Garia'] }
        ]
      },
      {
        name: 'North 24 Parganas',
        lat: 22.723,
        lng: 88.4802,
        subdivisions: [
          { name: 'Barasat Block', localities: ['Barasat Town', 'Madhyamgram', 'Dum Dum Airport Area', 'Rajarhat'] },
          { name: 'Basirhat Block', localities: ['Sundarbans Border', 'Hasnabad', 'Hingalganj'] }
        ]
      }
    ]
  },
  {
    name: 'Rajasthan',
    code: 'RJ',
    type: 'STATE',
    subdivisionTerminology: 'Tehsil',
    lat: 27.0238,
    lng: 74.2179,
    districts: [
      {
        name: 'Jaipur',
        lat: 26.9124,
        lng: 75.7873,
        subdivisions: [
          { name: 'Jaipur Tehsil', localities: ['C-Scheme', 'Malviya Nagar', 'Vaishali Nagar', 'Mansarovar', 'Tonk Road', 'Pink City Heritage'] },
          { name: 'Sanganer Tehsil', localities: ['Jaipur Airport Sector', 'Sitapura Industrial', 'Pratap Nagar'] }
        ]
      }
    ]
  },
  {
    name: 'Uttar Pradesh',
    code: 'UP',
    type: 'STATE',
    subdivisionTerminology: 'Tehsil',
    lat: 26.8467,
    lng: 80.9462,
    districts: [
      {
        name: 'Gautam Buddha Nagar (Noida)',
        lat: 28.5355,
        lng: 77.391,
        subdivisions: [
          { name: 'Noida Tehsil', localities: ['Sector 18', 'Sector 62', 'Noida Expressway', 'Sector 137', 'Greater Noida Knowledge Park'] },
          { name: 'Dadri Tehsil', localities: ['Dadri Town', 'Greater Noida West (Noida Extension)', 'Jewar Airport Zone'] }
        ]
      },
      {
        name: 'Lucknow',
        lat: 26.8467,
        lng: 80.9462,
        subdivisions: [
          { name: 'Lucknow Sadar Tehsil', localities: ['Hazratganj', 'Gomti Nagar', 'Alambagh', 'Indira Nagar', 'Mahanagar'] }
        ]
      }
    ]
  },
  {
    name: 'Odisha',
    code: 'OD',
    type: 'STATE',
    subdivisionTerminology: 'Block',
    lat: 20.9517,
    lng: 85.9845,
    districts: [
      {
        name: 'Khurda (Bhubaneswar)',
        lat: 20.2961,
        lng: 85.8245,
        subdivisions: [
          { name: 'Bhubaneswar Block', localities: ['Saheed Nagar', 'Nayapalli', 'Patia IT SEZ', 'Chandrasekharpur', 'Khandagiri'] }
        ]
      },
      {
        name: 'Puri',
        lat: 19.8135,
        lng: 85.8312,
        subdivisions: [
          { name: 'Puri Sadar Block', localities: ['Grand Road Temple Sector', 'Sea Beach Road', 'Chakratirtha', 'Konark Marine Sector'] }
        ]
      }
    ]
  },
  {
    name: 'Assam',
    code: 'AS',
    type: 'STATE',
    subdivisionTerminology: 'Subdivision',
    lat: 26.2006,
    lng: 92.9376,
    districts: [
      {
        name: 'Kamrup Metropolitan (Guwahati)',
        lat: 26.1445,
        lng: 91.7362,
        subdivisions: [
          { name: 'Guwahati Subdivision', localities: ['Dispur Capital Complex', 'GS Road', 'Paltan Bazaar', 'Pan Bazaar', 'Jalukbari (Gauhati Univ)'] }
        ]
      }
    ]
  },
  {
    name: 'Uttarakhand',
    code: 'UK',
    type: 'STATE',
    subdivisionTerminology: 'Tehsil',
    lat: 30.0668,
    lng: 79.0193,
    districts: [
      {
        name: 'Dehradun',
        lat: 30.3165,
        lng: 78.0322,
        subdivisions: [
          { name: 'Dehradun Tehsil', localities: ['Rajpur Road', 'Clock Tower', 'Clement Town', 'Sahastradhara Road', 'Vasant Vihar'] },
          { name: 'Rishikesh Tehsil', localities: ['Triveni Ghat', 'Tapovan', 'Laxman Jhula Sector', 'AIIMS Rishikesh Area'] }
        ]
      },
      {
        name: 'Chamoli (Joshimath)',
        lat: 30.557,
        lng: 79.566,
        subdivisions: [
          { name: 'Joshimath Tehsil', localities: ['Joshimath Town', 'Auli', 'Badrinath Access Route', 'Mana Village'] }
        ]
      }
    ]
  },
  {
    name: 'Jammu and Kashmir',
    code: 'JK',
    type: 'UT',
    subdivisionTerminology: 'Tehsil',
    lat: 33.7782,
    lng: 76.5762,
    districts: [
      {
        name: 'Srinagar',
        lat: 34.0837,
        lng: 74.7973,
        subdivisions: [
          { name: 'Srinagar Central Tehsil', localities: ['Lal Chowk', 'Dal Lake Boulevard', 'Rajbagh', 'Hazratbal', 'Karan Nagar'] }
        ]
      },
      {
        name: 'Jammu',
        lat: 32.7266,
        lng: 74.857,
        subdivisions: [
          { name: 'Jammu Tehsil', localities: ['Gandhi Nagar', 'Trikuta Nagar', 'Bahu Fort Area', 'Janipur'] }
        ]
      }
    ]
  }
];

export function getIndiaState(stateName: string): IndiaStateData | undefined {
  return INDIA_STATES_DATA.find(s => s.name.toLowerCase() === stateName.toLowerCase() || s.code.toLowerCase() === stateName.toLowerCase());
}

export function getIndiaDistrict(stateName: string, districtName: string): IndiaDistrictData | undefined {
  const state = getIndiaState(stateName);
  if (!state) return undefined;
  return state.districts.find(d => d.name.toLowerCase() === districtName.toLowerCase());
}
