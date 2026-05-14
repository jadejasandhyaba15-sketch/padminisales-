
export const SANDHIYA_TAX_AMOUNT = 28000;
export const PATHAN_TAX_AMOUNT = 19000;
export const DALALI_FEE = 67000; // New Dalali Fee for Room 260

// Commission Rates per Bill generated
export const COMMISSION_RATES: Record<string, number> = {
  "H.R.": 4500,
  "C.E.O.": 2900,
  "Fund Manager": 1900,
  "Bank Manager": 6900,
  "Sandhiya Manager": 8900,
  "Pathan Manager": 14900,
  "Employee": 1430 // Default standard employee
};

// Comprehensive List of Surat Areas (Zones)
export const SURAT_AREAS = [
  "Mota Varachha", "Nana Varachha", "Katargam", "Dabholi", "Singanpor", "Ved Road", "Amroli", 
  "Uttran", "Kosad", "Sarthana", "Simada", "Yogi Chowk", "Punagam", "Kargil Chowk", 
  "Kapodra", "L.H. Road", "Mini Bazar", "Varachha Main Road", "Ashwanikumar (AK) Road", 
  "Mahidharpura", "Adajan", "Pal Gam", "Jahangirpura", "Rander", "Piplod", "Vesu", 
  "City Light", "Bhatar", "Althan", "Udhna", "Limbayat", "Dindoli", "Godadara", 
  "Sachin", "Bamroli", "Pandestara", "Kamrej", "Pasodara", "Vrundavan Society",
  "Ghod Dod Road", "Athwa Lines", "Dumas Road", "New City Light"
];

export const SURAT_SOCIETIES = [
  "Gokuldham Society", "Vrundavan Residency", "Khodiyar Nagar", "Sita Nagar", 
  "Shiv Darshan Apt", "Royal Heights", "Silver Palace", "Diamond Nagar", "Angel Residency", 
  "Shyam Dham Society", "Bhakti Nagar", "Gopinath Society", "Madhav Park", "Krushna Kunj", 
  "Radhe Krishna Heights", "Sardar Patel Society", "Green City", "Dream Land", "Happy Home",
  "Nandanvan Society", "Swastik Apartment", "Avadh Residency", "Shalibhadra", "Takshashila",
  "Opera House", "Silicon Valley", "Rajhans Point", "Shubham Heights", "Deepmala", "Kailash Nagar",
  "Santosh Nagar", "Vijay Nagar", "Laxmi Enclave", "Prayagraj Society", "Matrushakti Society",
  "Vrundavan Dham", "Hari Darshan", "Tulsi Shyam", "Kailash Dham", "Sahajanand City",
  "Maruti Nandan", "Shree Rang", "Kalakunj", "Vaikunth Dham", "Shiv Shakti", "Mangalam",
  "Sarvottam Nagar", "Panchvati", "Nilkanth Heights", "Swarg Residency"
];

// Comprehensive List of Surat Landmarks (Najik no Vistar)
export const SURAT_LANDMARKS = [
  // Katargam / Dabholi / Ved Road
  "Dabholi Char Rasta", "Dabholi Bridge", "Aksharwadi Road", "Ambatlavadi", "Gajera Circle", 
  "Kantara Wala Road", "Singanpor Char Rasta", "Ved Road Char Rasta", "Bahucharaji Road",
  "Sahyog Chowk", "Lalita Chokdi", "Kansanagar", "Hari Darshan", "Paras Society", 
  "Nani Bahucharaji", "Swaminarayan Gurukul", "Gotalawadi", "Katargam Darwaja",

  // Varachha / Sarthana / Simada
  "Hirabaug Circle", "Kapodra Patiya", "Rachana Circle", "Mangadh Chowk", "Mini Bazar", 
  "Sarthana Jakatnaka", "Sarthana Nature Park", "Simada Naka", "Simada Gam", "Savji Korat Bridge",
  "Yogi Chowk", "Sudama Chowk", "Puna Gam Char Rasta", "Kargil Chowk", "Vikram Nagar",
  "Matawadi", "Baroda Prestige", "Podar Arcade", "Lambe Hanuman Road", "Bhatena",
  "Khodiyar Nagar Char Rasta", "Laxmi Diamond Market", "Sardar Chowk",

  // Mota Varachha / Uttran / Amroli
  "Mota Varachha Lake", "Sudama Chowk (Mota Varachha)", "Mahadev Chowk", "Abrama Road",
  "Utran Power House", "Amroli Bridge", "Kosad Awas", "Cross Road", "VIP Circle",
  "Lazaro Street", "Velanja Road",

  // Adajan / Rander / Pal
  "Gujarat Gas Circle", "L.P. Savani Circle", "Honey Park Road", "Prime Arcade",
  "Star Bazar", "Pal RTO", "Sanjeev Kumar Auditorium", "Galaxy Circle", "Mora Bhagal",
  "Rander Road", "Navyug College", "Cable Bridge",

  // Vesu / City Light / Bhatar
  "Vesu Cross Road", "VIP Road", "RahulRaj Mall", "VR Mall", "Dumas Road", 
  "Kargil Chowk (Piplod)", "Sargam Shopping Center", "Parle Point", "Bhatar Char Rasta",
  "Althan Tenement", "Breadliner Circle", "Anuvrat Dwar", "Surat Airport"
];

export const PRODUCT_NAMES = [
  "Diamond Necklace Set", "Gold Bangles (24ct)", "Bridal Lehenga (Designer)", 
  "Surat Textile Bulk Order", "Polished Diamonds (10ct)", "Antique Furniture Set",
  "Luxury Home Decor", "Export Quality Saree Lot", "Solitaire Ring", "Real Jarod Set",
  "Kundan Set (Heavy)", "Rose Gold Watch", "Platinum Ring Pair", "Designer Chaniya Choli",
  "Rough Diamond Lot", "Polki Set", "Jadtar Bangles", "Kanjivaram Saree Bundle"
];

// --- EXTENSIVE SURNAME LISTS BY SAMAJ ---

// Leuva Patel Surnames (Popular & Less Common) - MASSIVELY EXPANDED
export const LEUVA_SURNAMES = [
  "Patel", "Sojitra", "Vaghani", "Kakadiya", "Dhameliya", "Kathiriya", "Gondaliya", 
  "Mangukiya", "Radadiya", "Savani", "Gajera", "Kevadiya", "Unghad", "Bhalodia", 
  "Dholakia", "Sanghani", "Virani", "Bhuva", "Khunt", "Ribadiya", "Lathiya", 
  "Dhanani", "Mungra", "Kalsariya", "Kyada", "Thummar", "Dobariya", "Lukhi", 
  "Bhalala", "Padaliya", "Akbari", "Mendapara", "Kaswala", "Hirpara", "Sutariya", 
  "Golakiya", "Monpara", "Asodariya", "Baldha", "Butani", "Chodvadiya", "Dankhara",
  "Goti", "Hapani", "Italiya", "Jiyani", "Kalathiya", "Kanani", "Kotadiya", "Lakhani",
  "Malaviya", "Mavani", "Nakrani", "Narola", "Pansuriya", "Rakholiya", "Rupareliya",
  "Sakariya", "Sheladiya", "Talaviya", "Vaghasia", "Vekariya", "Zalavadiya", "Gabani",
  "Polara", "Sorathiya", "Ranpariya", "Babariya", "Pambhar", "Sidapara", "Antala",
  "Pethani", "Bavadiya", "Dhaduk", "Sardhara", "Paghdal", "Miyani", "Moradiya",
  "Koradiya", "Sudani", "Sabhaya", "Vasoya", "Bagadiya", "Sutrsandhiya", "Dhola", 
  "Jadvani", "Laavri", "Badreshiya", "Pedhadiya", "Tala", "Savaliya", "Bapodariya", 
  "Rangani", "Kundaliya", "Padsala", "Kher", "Golani", "Kikani", "Donga", "Bhanderi",
  "Chotaliya", "Matholiya", "Vachhani", "Tejani", "Lathigara", "Kikani", "Ramani",
  "Vamja", "Vadaliya", "Vaghasiya", "Vora", "Vasani", "Vaddoriya", "Trada", "Tank",
  "Shiyani", "Sherathiya", "Senjalia", "Satani", "Sanchala", "Rupapara", "Royya",
  "Radanpara", "Pipaliya", "Patoliya", "Parvadiya", "Nasit", "Nariya", "Noghanvadra",
  "Movaliya", "Mor"
];

// Kadva Patel Surnames (Popular & Less Common) - MASSIVELY EXPANDED
export const KADVA_SURNAMES = [
  "Patel", "Ukani", "Dadhania", "Fultariya", "Detroja", "Adroja", "Bhalodia", "Kaila", 
  "Amrutiya", "Aghara", "Jivani", "Varmora", "Faldu", "Kanjariya", "Makasana", 
  "Boda", "Bopaliya", "Chapla", "Chhatrola", "Dalsaniya", "Dangar", "Dethariya", 
  "Gami", "Ghodasara", "Kavar", "Ladani", "Limbasiya", "Lorriya", "Marvania", 
  "Namera", "Padsumbiya", "Panara", "Raninga", "Santoki", "Serasiya", "Shirvi", 
  "Sitapara", "Vadsola", "Vasoya", "Vidja", "Zala", "Kundariya", "Bhut", "Fephar",
  "Hingrajiya", "Kaveri", "Kalola", "Likhiya", "Mokariya", "Ogja", "Pusadiya",
  "Ropliya", "Sanja", "Tikariya", "Vachhani", "Vadavia", "Vanzara", "Zopala",
  "Kaghathara", "Jalariya", "Kaka", "Sanchaniya", "Thorya", 
  "Patidar", "Rupala", "Bhalani", "Viramgama", "Kavana",
  "Rangpariya", "Badreshiya", "Pedhadiya", "Bapodariya", "Kundaliya", "Kher",
  "Adroja", "Bhalodia", "Bhimani", "Chaniyara", "Chopda", "Dalsania", "Dadhaniya",
  "Detharia", "Dhaduk", "Dhorajiya", "Fefar", "Gami", "Ghataliya", "Ghetia",
  "Jakasaniya", "Javiya", "Kachhadiya", "Kaila", "Kaka", "Kavar", "Khadiya",
  "Limbasiya", "Makadia", "Makasana", "Modhavadiya", "Motaka", "Nanda", "Padariya",
  "Panara", "Parsana", "Pokar", "Ranipa", "Roda", "Sanja", "Sapariya", "Sidosana",
  "Talpada", "Thorala", "Vadaliya", "Vagh"
];

// Darbar Surnames (Added Explicitly)
export const DARBAR_SURNAMES = [
  "Jadeja", "Jadeja", "Jadeja", "Jadeja", // Higher weight for Jadeja
  "Zala", "Vaghela", "Rana", "Gohil", "Chudasama", "Sarvaiya", "Parmar", "Solanki",
  "Rathod", "Chauhan", "Sisodiya", "Raol", "Vala", "Khachar"
];

// --- NAME LISTS ---

// Swaminarayan Female Names (Devotional/Traditional)
export const SWAMINARAYAN_WOMEN_NAMES = [
  "Bhakti", "Haripriya", "Radha", "Laxmi", "Sarju", "Yamuna", 
  "Gopi", "Nandini", "Mukti", "Premvati", "Suvarala", "Smruti", "Shree",
  "Anami", "Harivallabha", "Krupali", "Radhika", "Shradha", "Vandana", 
  "Divya", "Poonam", "Purvi" // Removed Akshar, Sahajanand, Ghanshyam as they are male/deity names
];

// Modern Girl Names (Chhokari) - MASSIVELY EXPANDED (No 'ben' by default)
export const MODERN_GIRL_NAMES = [
  "Diya", "Jiya", "Dhruvi", "Heer", "Pari", "Aarya", "Vishwa", "Krisha", "Khushi", 
  "Niyati", "Riya", "Siya", "Kavya", "Mahi", "Jhanvi", "Prisha", "Angel", "Kiara", 
  "Bhakti", "Nandini", "Isha", "Suhani", "Mansi", "Drashti", "Kinjal", "Priya", 
  "Sneha", "Bhumika", "Rutvi", "Tanisha", "Krupali", "Foram", "Urvashi", "Jinal", 
  "Gopi", "Krishna", "Radha", "Mira", "Shruti", "Swati", "Bansi", "Happy",
  "Janvi", "Komal", "Mahek", "Nidhi", "Princy", "Tanvi", "Vaidehi", "Yesha",
  "Aarohi", "Aastha", "Charmi", "Devanshi", "Dhwani", "Esha", "Freya", 
  "Grishma", "Hetal", "Ishita", "Janki", "Kesar", "Keya", "Labdhi", "Moksha", 
  "Navya", "Ojasvi", "Prachi", "Rahi", "Riddhi", "Saumya", "Trisha", "Unnati", 
  "Vani", "Vrinda", "Yatri", "Zeel", "Aadhya", "Anaisha", "Shanvi", "Kianna",
  "Aashi", "Avani", "Bhoomi", "Chahna", "Darshana", "Dharti", "Ekta", 
  "Greeshma", "Hardi", "Ina", "Juhi", "Kajal", "Lisha", "Mayuri", "Nirali", 
  "Pinky", "Richa", "Siddhi", "Twinkle", "Urja", "Vibhuti", "Yamini", "Zarna",
  "Aangi", "Aanshi", "Aayushi", "Aditi", "Ahana", "Akanksha", "Alka", "Amisha",
  "Aneri", "Anjali", "Ankita", "Anokhi", "Anushka", "Archana", "Arpita", "Ashka",
  "Ashvi", "Asmi", "Avni", "Bansari", "Bhargavi", "Bhavisha", "Bhavna", "Bijjal",
  "Binjal", "Chaitali", "Chandni", "Dharmi", "Dhruva", "Dhwaja", "Dipal", "Dishita",
  "Divya", "Diyara", "Falguni", "Gargi", "Gauravi", "Gayatri", "Heli", "Hemali",
  "Hiral", "Hirva", "Hita", "Honey", "Ipsa", "Ishani", "Jaanvi", "Jagruti", "Jahanvi",
  "Jaini", "Jeni", "Jenisha", "Jeeya", "Jhalak", "Jill", "Jinkle", "Jiyaa", "Kairavi",
  "Kajol", "Kashish", "Katha", "Kavya", "Kejal", "Khushboo", "Khwaish", "Krina",
  "Krupali", "Kunjal", "Mahima", "Maitri", "Maitry", "Manali", "Manasvi", "Manjari",
  "Margi", "Meera", "Megha", "Mishri", "Mitali", "Mitwa", "Monika", "Mosam", "Mudra",
  "Mukta", "Naina", "Naira", "Naysha", "Nehal", "Nency", "Netra", "Nidhi", "Nilam",
  "Nirja", "Nirvi", "Nisha", "Nishka", "Nupur", "Ojal", "Pahal", "Palak", "Pankti",
  "Parita", "Payal", "Pinal", "Pooja", "Prarthana", "Preksha", "Prerna",
  "Priyanka", "Pushti", "Rachana", "Radhika", "Rajvi", "Reeva", "Riya",
  "Roshni", "Rucha", "Ruchi", "Ruchita", "Ruhani", "Ruju", "Rupal", "Rushika",
  "Sachi", "Suhani", "Sakshi", "Saloni", "Samruddhi", "Sanjana", "Sanskrouti",
  "Sanya", "Sarita", "Satyami", "Sejal", "Shaily", "Shikha", "Shivani", 
  "Shreya", "Shrushti", "Shweta", "Simran", "Smiti", "Sohini", "Sonali",
  "Suhani", "Surabhi", "Swara", "Tanvi", "Tapasi", "Tejal", "Trishala", "Tulsi",
  "Urmi", "Urvi", "Vaibhavi", "Vaishnavi", "Vanshi", "Vanshika", "Varda", "Vasundhara",
  "Veera", "Vidhi", "Vidisha", "Vihana", "Vrushti", "Vishwa", "Yacha", "Yamini",
  "Yashvi", "Yasti", "Yukti", "Zankar", "Zara", "Zil"
];

// Traditional Women Names (Mahila) - MASSIVELY EXPANDED (We will append 'ben' in generator)
export const TRADITIONAL_WOMEN_NAMES = [
  "Savita", "Kanta", "Shanta", "Rama", "Leela", "Ganga", "Gomti", "Urmila", "Hansa", 
  "Manju", "Jaya", "Rekha", "Shila", "Nirmala", "Pushpa", "Madhu", "Bhanu", "Jasoda", 
  "Kamla", "Parvati", "Saraswati", "Divali", "Jashu", "Laxmi", "Vasanti", "Indira", 
  "Saroj", "Shardha", "Mukta", "Kastur", "Monghi", "Diwal", "Zaver",
  "Labhu", "Kanku", "Jiviben", "Dhay", "Manjul", "Rasil", "Champa",
  "Aruna", "Bhavna", "Chetna", "Daksha", "Geeta", "Hemlata", "Indu", "Jyoti",
  "Kalpana", "Lalita", "Meena", "Nayana", "Padma", "Prafulla", "Rajul", "Sudha",
  "Tarla", "Usha", "Varsha", "Yashoda", "Ansuya", "Vimla", "Sushila", "Ramila",
  "Amba", "Annapurna", "Bhagwati", "Chandrika", "Durga", "Gauri", "Heena", 
  "Jasuben", "Kusum", "Lataben", "Maniben", "Narmada", "Paniben", "Ratan", 
  "Rukhmani", "Samjuben", "Triveni", "Valiben", "Zalaben",
  "Alpa", "Amita", "Anjana", "Anita", "Asha", "Asmita", "Bakula", "Bhartiben",
  "Bhavnaben", "Chandaben", "Charuben", "Chhayaben", "Damyanti", "Darshana",
  "Deepa", "Deviben", "Dharmishtha", "Dipti", "Divyaben", "Falguni", "Gayatri",
  "Gita", "Hansaben", "Harshaben", "Heenaben", "Hemaben", "Hiraben", "Ilaben",
  "Jagrutiben", "Jashodaben", "Jasumatiben", "Jayaben", "Jayashree", "Jignaben",
  "Jyotsana", "Kajalben", "Kaminiben", "Kanchanben", "Kavita", "Kishoriben",
  "Kokila", "Komal", "Krishnaben", "Kunjbala", "Lilavantiben", "Madhaviben",
  "Madhuben", "Maheshwari", "Malaben", "Mamtaben", "Manjulaben", "Manoramaben",
  "Mayaben", "Minaben", "Mitalben", "Mittaben", "Mona", "Naliniben", "Nandaben",
  "Nayanaben", "Nilaben", "Nimishaben", "Niruben", "Nitaben", "Pallaviben",
  "Parul", "Poonamben", "Pragnaben", "Pravinaben", "Preetiben", "Pritiben",
  "Purnimaben", "Radhaben", "Raginiben", "Rajshree", "Ranjanben", "Rashmiben",
  "Reenaben", "Renukaben", "Reshmaben", "Ritanben", "Rohaniben", "Rupalben",
  "Sadhana", "Sangita", "Sanjuben", "Saryuben", "Seemaben", "Sharmilaben",
  "Shobhnaben", "Shobhanaben", "Shital", "Shwetaben", "Smita", "Sonal",
  "Sonuben", "Subhadraben", "Sunita", "Surekhaben", "Sushmaben", "Swatiben",
  "Tanujaben", "Taraben", "Tejalben", "Trushaben", "Ushaben", "Vaishaliben",
  "Vandanaben", "Vanishaben", "Varshaben", "Veenaben", "Vijayaben", "Vimalaben",
  "Vinaben", "Yognaben"
];

// Patel / General Men Names (Traditional & Modern)
export const PATEL_MEN_NAMES = [
  "Ramesh", "Suresh", "Mahesh", "Dinesh", "Naresh", "Paresh", "Kamlesh", "Vimlesh",
  "Rajesh", "Jayesh", "Bhavesh", "Hitesh", "Jignesh", "Alpesh", "Kalpesh", "Chetan",
  "Pravin", "Nitin", "Ashvin", "Pankaj", "Sanjay", "Vijay", "Mukesh", "Bharat",
  "Kanji", "Mavji", "Velji", "Nanji", "Gokal", "Jetha", "Popat", "Chhagan", "Magan",
  "Babu", "Ramu", "Shyam", "Ghanshyam", "Gopal", "Kirit", "Vipul", "Hemant", "Ashok",
  "Kishore", "Navin", "Praful", "Prakash", "Manish", "Rahul", "Gaurav", "Amit",
  "Anil", "Sunil", "Dilip", "Haresh", "Kanti", "Shantilal", "Raman", "Natwar"
];

export const MODERN_BOY_NAMES = [
  "Aarav", "Vihaan", "Vivaan", "Ananya", "Diyaan", "Kiaan", "Shaurya", "Reyansh",
  "Ayaan", "Dhruv", "Rudra", "Arjun", "Aarush", "Yuvan", "Darshan", "Kavya",
  "Parv", "Aarish", "Daksh", "Vedant", "Aryan", "Vihan", "Rishi", "Neel",
  "Harsh", "Dharm", "Meet", "Zeel", "Fenil", "Shlok", "Sneh", "Rana", "Falgun",
  "Bhavya", "Dev", "Jeet", "Om", "Prem", "Raj", "Samar", "Tirth", "Vansh", "Yash",
  "Yug", "Het", "Manav", "Kavy", "Priyansh", "Ritwik", "Darsh"
];

// Darbar Women Names (For Jadeja/Kshatriya) - Expanded (We will append 'ba' if missing)
export const DARBAR_WOMEN_NAMES = [
  "Sandhiya", "Raj", "Monghi", "Jiji", "Hir", "Pan", "Kashi", 
  "Son", "Rudi", "Ganga", "Jethi", "Santok", "Ujam", "Mina", 
  "Hetal", "Jaya", "Kirti", "Maya", "Pushpa", "Kunvar",
  "Maher", "Saju", "Moti", "Nani", "Val", "Keshar", "Ful", 
  "Takhat", "Radha", "Ratan", "Kanku", "Amba", "Diwali", 
  "Mankunvar", "Rajkunvar", "Suraj", "Chandra", "Nandkunvar", 
  "Devkunvar", "Anop", "Gulab", "Champa", "Kel", "Lad", "Rup", 
  "Samat", "Vasant", "Indra", "Gayatri", "Priyanka", "Divya", 
  "Anjali", "Mittal", "Kinjal", "Shital", "Kajal", "Payal", 
  "Mayuri", "Vaishali", "Dimple", "Rinku", "Pinky", "Nidhi", 
  "Krishna", "Dharmishtha", "Bhavna", "Jyoti", "Asha", "Gita", 
  "Sonal", "Hina", "Shilpa", "Varsha", "Rekha", "Manjula", 
  "Hansa", "Savita", "Shanta", "Kanta", "Ramila", "Kokila", 
  "Narmada", "Jasumati", "Lila", "Gauri", "Laxmi", "Parvati", 
  "Saraswati", "Durga", "Baa", "Jiku", "Niru", "Prafulla"
];

// Darbar Men Names (Boys/Men) - Names that sound royal or use 'sinh'
export const DARBAR_MEN_NAMES = [
  "Jayraj", "Digvijay", "Vanraj", "Mahavir", "Kripal", "Siddhrajsinh",
  "Pruthviraj", "Indravijay", "Dharmendrasinh", "Yuvrajsinh", "Mayurdhvaj",
  "Satyajit", "Ranvir", "Hardiksinh", "Raviraj", "Kuldeepsinh", "Kiritsinh",
  "Pravinsinh", "Mahendrasinh", "Rajendrasinh", "Jitsinh", "Bahadursinh",
  "Gambhirsinh", "Joravarsinh", "Balvantsinh", "Pradyumansinh", "Dilipsinh",
  "Gajendrasinh", "Aniruddhsinh", "Bhupendrasinh", "Narendrasinh", "Surendrasinh",
  "Vikramsinh", "Harpalsinh", "Rudrasinh", "Adityasinh", "Divyaraj", "Saktisinh",
  "Jaideepsinh", "Pushparaj", "Krishnakumarsinh", "Bhavani", "Ranjit", "Pratap",
  "Arjunsinh", "Lakhdhir", "Hamir", "Surubha", "Kanubha", "Manubha", "Bapubha",
  "Gilubha", "Navalsinh", "Ajaysinh", "Vijaysinh", "Sanjaysinh", "Raghuvir",
  "Vishwaraj", "Janaksinh", "Kanaksinh", "Ghanshyamsinh", "Parakramsinh", "Suryakant"
];

// Verification Agents (Muslim Community) & Older Male Names for Suffix
export const MUSLIM_NAMES = [
  "Imran", "Farooq", "Ahmed", "Salman", "Rafiq", "Yusuf", "Zaid", "Bilal", "Sohail", "Firoz",
  "Abdul", "Rahim", "Ismail", "Ibrahim", "Suleman", "Osman", "Gafur", "Kadar", "Yakub", "Sikandar",
  "Mohammad", "Mustafa", "Ali", "Hasan", "Hussain", "Javed", "Altaf", "Aslam", "Arif"
];

export const MUSLIM_SURNAMES = [
  "Sheikh", "Pathan", "Khan", "Memon", "Qureshi", "Ansari", "Siddiqui", "Mirza", "Saiyad", "Patel", "Vora"
];

// --- Extra Regions (Maharashtra, Bangalore, Delhi, Haryana) Women Names & Surnames ---
export const MH_SURNAMES = [
  "Deshmukh", "Patil", "Joshi", "Kulkarni", "Deshpande", "Pawar", "Kadam", "Shinde",
  "Gaikwad", "Jadhav", "Bhosale", "Kale", "Wagh", "Chavan"
];

export const MH_WOMEN_NAMES = [
  "Pooja", "Priya", "Sneha", "Anjali", "Neha", "Aarti", "Sonali", "Shruti",
  "Aditi", "Pallavi", "Priyanka", "Amruta", "Rutuja", "Pranali", "Roshni"
];

export const BLR_SURNAMES = [
  "Gowda", "Reddy", "Rao", "Shetty", "Patil", "Bhat", "Hegde", "Nayak",
  "Shenoy", "Iyer"
];

export const BLR_WOMEN_NAMES = [
  "Kavya", "Divya", "Ramya", "Shruthi", "Nandini", "Ashwini", "Meghana",
  "Harshitha", "Anusha", "Chaithra", "Sahana", "Bhavya"
];

export const DELHI_SURNAMES = [
  "Sharma", "Verma", "Gupta", "Malhotra", "Kapoor", "Singh", "Chopra",
  "Arora", "Bhatia", "Kaur"
];

export const DELHI_WOMEN_NAMES = [
  "Neha", "Riya", "Kriti", "Pooja", "Shivani", "Simran", "Sakshi",
  "Nisha", "Shreya", "Nidhi", "Sanya", "Mehak"
];

export const HR_SURNAMES = [
  "Chaudhary", "Yadav", "Dahiya", "Ahlawat", "Khatri", "Panghal",
  "Phogat", "Chahal"
];

export const HR_WOMEN_NAMES = [
  "Pooja", "Preeti", "Kavita", "Suman", "Sunita", "Reena", "Manju",
  "Geeta", "Seema", "Anju", "Neetu", "Priyanka"
];
// --- End Extra Regions ---

// --- KATHIAWADI INTERNAL CHAT DATA ---

export const KATHIAWADI_OPENERS = [
  "Ali, aa parso wadu payment aayu ke nai?",
  "Jov ne ben, aa Vesu vali party phone nathi uthavti.",
  "Sandhiya Tax ni entry padi gai che system ma?",
  "Banking ma aaj ketla cheque nakhvana che?",
  "Aaje to bahu kaam che, Pathan Tax ni 3 file pending padi che.",
  "Admin sir ne kyo ne jara, server slow chale che.",
  "Navo maal godown par utari gayo?",
  "Baka, aa Varachha vali party no hisab clear karavo ne.",
  "Bank statement aavi gayu hoy to verify kari lejo.",
  "Gharak ne invoice whatsapp karyu?",
  "Order no. {billId} ma 'Pathan Tax' add karvano rahi gayo lagto che."
];

export const KATHIAWADI_REPLIES = [
  "Ha ben, hu hamnaj jov chu.",
  "Na re, haji pending bole che.",
  "Me phone karyo to, e ke che sanje angadiya ma moklave che.",
  "Entry padi gai che, tame khali verify kari lyo.",
  "Are e party no swabhash jaro tedo che, payment ma vaar lagadse.",
  "Ha, me hamnaj HDFC ma check karyu, clearing ma che.",
  "Chinta nai karo, me Dalal ne vat kari lidhi che.",
  "Sandhiya tax vagar bill banavta nai, saheb khijase.",
  "Haji 5 min ma update aapi dau chu tamne.",
  "Account clear che, dispatch karavi dyo.",
  "Ena statement ma locho che, farethi check karvu padse.",
  "Ha ha, e to thai jase, tame biju kyo."
];

export const ADMIN_REPLIES = [
  "Hu jov chu, tame tamaru kaam chalu rakho.",
  "Payment aavi gayu che, me verify karyu.",
  "Koi pan bill 'Pathan Tax' vagar pass na thatu joiye.",
  "Banking nu kaam patavi ne report moklo.",
  "Aa party trusted che, jaldi verify kari dyo.",
  "Okay, hu Dalal sathe vat kari lau chu.",
  "System ma entry padi dyo, hu approve kari dau chu."
];
