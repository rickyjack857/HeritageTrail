// Six curated destinations for each of India’s 28 states and 8 union territories.
export interface DestinationSeed {
  name: string;
  city: string;
  category: string;
  summary: string;
}
export interface RegionSeed {
  state: string;
  places: DestinationSeed[];
}
export const INDIA_REGIONS: RegionSeed[] = [
  {
    "state": "Andhra Pradesh",
    "places": [
      {
        "name": "Tirumala Venkateswara Temple",
        "city": "Tirupati",
        "category": "Temples",
        "summary": "A major Vaishnavite pilgrimage centre on the sacred Tirumala hills."
      },
      {
        "name": "Lepakshi Veerabhadra Temple",
        "city": "Lepakshi",
        "category": "Temples",
        "summary": "Vijayanagara murals, carved pillars, and a monumental Nandi celebrate sixteenth-century artistry."
      },
      {
        "name": "Amaravati Stupa",
        "city": "Amaravati",
        "category": "Monuments",
        "summary": "An ancient Buddhist site associated with the celebrated Amaravati school of sculpture."
      },
      {
        "name": "Undavalli Caves",
        "city": "Undavalli",
        "category": "Monuments",
        "summary": "Rock-cut chambers near the Krishna River include a large reclining Vishnu sculpture."
      },
      {
        "name": "Gandikota Fort",
        "city": "Gandikota",
        "category": "Forts",
        "summary": "A fortified settlement overlooking the dramatic Pennar River gorge."
      },
      {
        "name": "Simhachalam Temple",
        "city": "Visakhapatnam",
        "category": "Temples",
        "summary": "A hilltop temple dedicated to Varaha Lakshmi Narasimha with richly carved architecture."
      }
    ]
  },
  {
    "state": "Arunachal Pradesh",
    "places": [
      {
        "name": "Tawang Monastery",
        "city": "Tawang",
        "category": "Historical Buildings",
        "summary": "A major Gelug Buddhist monastery preserving Himalayan religious art and traditions."
      },
      {
        "name": "Ziro Valley",
        "city": "Ziro",
        "category": "Natural & Cultural Landscapes",
        "summary": "Apatani villages and traditional wet-rice cultivation shape this distinctive cultural landscape."
      },
      {
        "name": "Ita Fort",
        "city": "Itanagar",
        "category": "Forts",
        "summary": "Historic brick fortifications that give Arunachal Pradesh’s capital its name."
      },
      {
        "name": "Golden Pagoda",
        "city": "Namsai",
        "category": "Temples",
        "summary": "A Theravada Buddhist landmark reflecting the cultural traditions of the Tai Khamti community."
      },
      {
        "name": "Dirang Dzong",
        "city": "Dirang",
        "category": "Cultural Villages",
        "summary": "A traditional fortified village with stone houses and Monpa cultural heritage."
      },
      {
        "name": "Bomdila Monastery",
        "city": "Bomdila",
        "category": "Historical Buildings",
        "summary": "A Buddhist monastery set among the mountain settlements of West Kameng."
      }
    ]
  },
  {
    "state": "Assam",
    "places": [
      {
        "name": "Kamakhya Temple",
        "city": "Guwahati",
        "category": "Temples",
        "summary": "A revered Shakti pilgrimage site on Nilachal Hill with distinctive Assamese temple architecture."
      },
      {
        "name": "Rang Ghar",
        "city": "Sivasagar",
        "category": "Historical Buildings",
        "summary": "An Ahom royal pavilion historically used to watch games and ceremonial events."
      },
      {
        "name": "Talatal Ghar",
        "city": "Sivasagar",
        "category": "Historical Buildings",
        "summary": "An Ahom palace complex with surviving brick structures and underground sections."
      },
      {
        "name": "Majuli Satras",
        "city": "Majuli",
        "category": "Cultural Villages",
        "summary": "Vaishnavite monasteries preserve Sattriya dance, mask-making, and river-island traditions."
      },
      {
        "name": "Charaideo Moidams",
        "city": "Charaideo",
        "category": "Monuments",
        "summary": "UNESCO-listed royal burial mounds commemorate the Ahom dynasty."
      },
      {
        "name": "Kaziranga National Park",
        "city": "Golaghat and Nagaon",
        "category": "Natural & Cultural Landscapes",
        "summary": "A UNESCO World Heritage landscape celebrated for one-horned rhinoceroses and wetland biodiversity."
      }
    ]
  },
  {
    "state": "Bihar",
    "places": [
      {
        "name": "Mahabodhi Temple",
        "city": "Bodh Gaya",
        "category": "Temples",
        "summary": "A UNESCO-listed Buddhist pilgrimage complex marking the Buddha’s enlightenment."
      },
      {
        "name": "Nalanda Mahavihara",
        "city": "Nalanda",
        "category": "Monuments",
        "summary": "UNESCO-listed ruins of a major ancient centre of Buddhist learning."
      },
      {
        "name": "Vikramshila Ruins",
        "city": "Antichak",
        "category": "Monuments",
        "summary": "The remains of a Pala-era Buddhist university near the Ganges."
      },
      {
        "name": "Takht Sri Patna Sahib",
        "city": "Patna",
        "category": "Temples",
        "summary": "An important Sikh shrine commemorating the birthplace of Guru Gobind Singh."
      },
      {
        "name": "Barabar Caves",
        "city": "Jehanabad",
        "category": "Monuments",
        "summary": "Mauryan-era rock-cut caves known for exceptionally polished stone interiors."
      },
      {
        "name": "Vishwa Shanti Stupa",
        "city": "Rajgir",
        "category": "Monuments",
        "summary": "A hilltop peace pagoda above the historic Buddhist landscape of Rajgir."
      }
    ]
  },
  {
    "state": "Chhattisgarh",
    "places": [
      {
        "name": "Lakshmana Temple",
        "city": "Sirpur",
        "category": "Temples",
        "summary": "An early brick temple with intricately carved stone doorways in historic Sirpur."
      },
      {
        "name": "Chitrakote Falls",
        "city": "Bastar",
        "category": "Natural & Cultural Landscapes",
        "summary": "A broad waterfall on the Indravati River within Bastar’s cultural landscape."
      },
      {
        "name": "Bhoramdeo Temple",
        "city": "Kabirdham",
        "category": "Temples",
        "summary": "A medieval Shiva temple renowned for detailed stone sculpture."
      },
      {
        "name": "Danteshwari Temple",
        "city": "Dantewada",
        "category": "Temples",
        "summary": "A sacred landmark closely connected with Bastar’s Dussehra traditions."
      },
      {
        "name": "Kanger Valley National Park",
        "city": "Bastar",
        "category": "Natural & Cultural Landscapes",
        "summary": "Forests, limestone caves, and waterfalls shelter rich regional biodiversity."
      },
      {
        "name": "Ratanpur Fort",
        "city": "Ratanpur",
        "category": "Forts",
        "summary": "Ruins of a historic fortified capital associated with the Kalachuri rulers."
      }
    ]
  },
  {
    "state": "Goa",
    "places": [
      {
        "name": "Basilica of Bom Jesus",
        "city": "Old Goa",
        "category": "Historical Buildings",
        "summary": "A UNESCO-listed church containing the relics of Saint Francis Xavier."
      },
      {
        "name": "Se Cathedral",
        "city": "Old Goa",
        "category": "Historical Buildings",
        "summary": "A monumental Portuguese-era cathedral within Goa’s UNESCO church ensemble."
      },
      {
        "name": "Fort Aguada",
        "city": "Candolim",
        "category": "Forts",
        "summary": "A seventeenth-century coastal fort overlooking the Arabian Sea."
      },
      {
        "name": "Chapora Fort",
        "city": "Chapora",
        "category": "Forts",
        "summary": "Hilltop ramparts above the Chapora River and Goa’s northern coastline."
      },
      {
        "name": "Shri Mangeshi Temple",
        "city": "Priol",
        "category": "Temples",
        "summary": "A prominent Goan temple known for its lamp tower and local devotional traditions."
      },
      {
        "name": "Fontainhas",
        "city": "Panaji",
        "category": "Cultural Villages",
        "summary": "Panaji’s historic Latin Quarter preserves colourful houses and narrow old streets."
      }
    ]
  },
  {
    "state": "Gujarat",
    "places": [
      {
        "name": "Rani ki Vav",
        "city": "Patan",
        "category": "Monuments",
        "summary": "A UNESCO-listed stepwell celebrated for its elaborate sculptural programme."
      },
      {
        "name": "Sun Temple, Modhera",
        "city": "Modhera",
        "category": "Temples",
        "summary": "An eleventh-century solar temple with a stepped tank and carved assembly hall."
      },
      {
        "name": "Dholavira",
        "city": "Kutch",
        "category": "Monuments",
        "summary": "A UNESCO-listed Harappan city notable for urban planning and water-management systems."
      },
      {
        "name": "Champaner-Pavagadh Archaeological Park",
        "city": "Panchmahal",
        "category": "Monuments",
        "summary": "A UNESCO-listed ensemble of mosques, fortifications, and sacred hill architecture."
      },
      {
        "name": "Somnath Temple",
        "city": "Prabhas Patan",
        "category": "Temples",
        "summary": "A major Shiva pilgrimage destination on the Saurashtra coast."
      },
      {
        "name": "Sabarmati Ashram",
        "city": "Ahmedabad",
        "category": "Museums",
        "summary": "Mahatma Gandhi’s former ashram preserves the history of India’s independence movement."
      }
    ]
  },
  {
    "state": "Haryana",
    "places": [
      {
        "name": "Sheikh Chilli’s Tomb",
        "city": "Thanesar",
        "category": "Monuments",
        "summary": "A Mughal-era tomb complex with a madrasa and ornamental gardens."
      },
      {
        "name": "Brahma Sarovar",
        "city": "Kurukshetra",
        "category": "Natural & Cultural Landscapes",
        "summary": "A sacred tank central to Kurukshetra’s pilgrimage and festival traditions."
      },
      {
        "name": "Pinjore Gardens",
        "city": "Pinjore",
        "category": "Historical Buildings",
        "summary": "Terraced Mughal-style gardens with pavilions and water channels."
      },
      {
        "name": "Firoz Shah Palace Complex",
        "city": "Hisar",
        "category": "Historical Buildings",
        "summary": "Fourteenth-century palace remains associated with Firoz Shah Tughlaq."
      },
      {
        "name": "Rakhigarhi",
        "city": "Hisar",
        "category": "Monuments",
        "summary": "One of the largest known Harappan settlements in the Indian subcontinent."
      },
      {
        "name": "Surajkund",
        "city": "Faridabad",
        "category": "Monuments",
        "summary": "A historic reservoir known today for its annual international crafts fair."
      }
    ]
  },
  {
    "state": "Himachal Pradesh",
    "places": [
      {
        "name": "Hadimba Devi Temple",
        "city": "Manali",
        "category": "Temples",
        "summary": "A timber-and-stone temple with a tiered roof amid a cedar grove."
      },
      {
        "name": "Kangra Fort",
        "city": "Kangra",
        "category": "Forts",
        "summary": "An ancient hill fortress commanding the valleys of the Kangra region."
      },
      {
        "name": "Tabo Monastery",
        "city": "Tabo",
        "category": "Historical Buildings",
        "summary": "A historic Buddhist monastery preserving ancient murals and earthen architecture."
      },
      {
        "name": "Key Monastery",
        "city": "Spiti",
        "category": "Historical Buildings",
        "summary": "A Tibetan Buddhist monastery rising above the Spiti River valley."
      },
      {
        "name": "Bhuri Singh Museum",
        "city": "Chamba",
        "category": "Museums",
        "summary": "A museum of Chamba’s miniature paintings, inscriptions, and regional arts."
      },
      {
        "name": "Viceregal Lodge",
        "city": "Shimla",
        "category": "Historical Buildings",
        "summary": "A colonial-era landmark now housing the Indian Institute of Advanced Study."
      }
    ]
  },
  {
    "state": "Jharkhand",
    "places": [
      {
        "name": "Baidyanath Temple",
        "city": "Deoghar",
        "category": "Temples",
        "summary": "A major Shiva pilgrimage complex associated with the annual Shravani journey."
      },
      {
        "name": "Maluti Temples",
        "city": "Maluti",
        "category": "Temples",
        "summary": "A village cluster of terracotta temples with distinctive relief decoration."
      },
      {
        "name": "Betla National Park",
        "city": "Latehar",
        "category": "Natural & Cultural Landscapes",
        "summary": "A forest landscape near the historic Palamu forts."
      },
      {
        "name": "Palamu Forts",
        "city": "Palamu",
        "category": "Forts",
        "summary": "Two ruined forts associated with the Chero rulers of the region."
      },
      {
        "name": "Jagannath Temple, Ranchi",
        "city": "Ranchi",
        "category": "Temples",
        "summary": "A hilltop temple inspired by the Jagannath tradition of Odisha."
      },
      {
        "name": "Hundru Falls",
        "city": "Ranchi",
        "category": "Natural & Cultural Landscapes",
        "summary": "The Subarnarekha River drops over a rocky escarpment in the Chota Nagpur plateau."
      }
    ]
  },
  {
    "state": "Karnataka",
    "places": [
      {
        "name": "Mysore Palace",
        "city": "Mysuru",
        "category": "Historical Buildings",
        "summary": "A royal residence celebrated for its Indo-Saracenic architecture."
      },
      {
        "name": "Hampi Heritage Site",
        "city": "Hampi",
        "category": "Monuments",
        "summary": "UNESCO-listed remains of the Vijayanagara capital."
      },
      {
        "name": "Chennakeshava Temple",
        "city": "Belur",
        "category": "Temples",
        "summary": "A UNESCO-listed Hoysala temple with intricate soapstone sculpture."
      },
      {
        "name": "Hoysaleswara Temple",
        "city": "Halebidu",
        "category": "Temples",
        "summary": "A UNESCO-listed temple renowned for elaborate friezes and carved deities."
      },
      {
        "name": "Pattadakal Monuments",
        "city": "Pattadakal",
        "category": "Monuments",
        "summary": "UNESCO-listed Chalukya temples blend northern and southern architectural traditions."
      },
      {
        "name": "Gol Gumbaz",
        "city": "Vijayapura",
        "category": "Monuments",
        "summary": "The mausoleum of Muhammad Adil Shah is famed for its vast dome and whispering gallery."
      }
    ]
  },
  {
    "state": "Kerala",
    "places": [
      {
        "name": "Padmanabhaswamy Temple",
        "city": "Thiruvananthapuram",
        "category": "Temples",
        "summary": "A prominent Vishnu temple combining Kerala and Dravidian architectural traditions."
      },
      {
        "name": "Mattancherry Palace",
        "city": "Kochi",
        "category": "Museums",
        "summary": "A historic palace preserving murals and the legacy of Kochi’s royal family."
      },
      {
        "name": "Fort Kochi",
        "city": "Kochi",
        "category": "Cultural Villages",
        "summary": "Historic waterfront streets reflect centuries of maritime trade and cultural exchange."
      },
      {
        "name": "Bekal Fort",
        "city": "Bekal",
        "category": "Forts",
        "summary": "A large coastal fort with sea-facing ramparts in northern Kerala."
      },
      {
        "name": "Guruvayur Temple",
        "city": "Guruvayur",
        "category": "Temples",
        "summary": "An important Krishna pilgrimage centre with enduring ritual and performing-art traditions."
      },
      {
        "name": "Edakkal Caves",
        "city": "Wayanad",
        "category": "Monuments",
        "summary": "Rock shelters preserve ancient petroglyphs on the Ambukuthi hills."
      }
    ]
  },
  {
    "state": "Madhya Pradesh",
    "places": [
      {
        "name": "Sanchi Stupa",
        "city": "Sanchi",
        "category": "Monuments",
        "summary": "A UNESCO-listed Buddhist monument with carved gateways."
      },
      {
        "name": "Khajuraho Temples",
        "city": "Khajuraho",
        "category": "Temples",
        "summary": "UNESCO-listed Chandela temples celebrated for their stone sculpture."
      },
      {
        "name": "Bhimbetka Rock Shelters",
        "city": "Raisen",
        "category": "Monuments",
        "summary": "UNESCO-listed rock shelters preserve prehistoric paintings and traces of early habitation."
      },
      {
        "name": "Gwalior Fort",
        "city": "Gwalior",
        "category": "Forts",
        "summary": "A hilltop fortress with palaces, temples, and richly decorated stone facades."
      },
      {
        "name": "Jahaz Mahal",
        "city": "Mandu",
        "category": "Historical Buildings",
        "summary": "A palace set between two water bodies in the historic fortified city of Mandu."
      },
      {
        "name": "Mahakaleshwar Temple",
        "city": "Ujjain",
        "category": "Temples",
        "summary": "A major Shiva shrine central to Ujjain’s sacred identity."
      }
    ]
  },
  {
    "state": "Maharashtra",
    "places": [
      {
        "name": "Ajanta Caves",
        "city": "Aurangabad district",
        "category": "Monuments",
        "summary": "UNESCO-listed Buddhist caves preserve extraordinary paintings and sculpted interiors."
      },
      {
        "name": "Ellora Caves",
        "city": "Verul",
        "category": "Monuments",
        "summary": "UNESCO-listed Buddhist, Hindu, and Jain caves include the rock-cut Kailasa temple."
      },
      {
        "name": "Elephanta Caves",
        "city": "Mumbai Harbour",
        "category": "Monuments",
        "summary": "UNESCO-listed island caves feature monumental Shiva sculptures."
      },
      {
        "name": "Chhatrapati Shivaji Maharaj Terminus",
        "city": "Mumbai",
        "category": "Historical Buildings",
        "summary": "A UNESCO-listed railway station combining Victorian Gothic and Indian design."
      },
      {
        "name": "Raigad Fort",
        "city": "Raigad",
        "category": "Forts",
        "summary": "The hill fortress served as the capital of Chhatrapati Shivaji Maharaj."
      },
      {
        "name": "Shaniwar Wada",
        "city": "Pune",
        "category": "Historical Buildings",
        "summary": "Surviving gates and foundations recall the eighteenth-century seat of the Peshwas."
      }
    ]
  },
  {
    "state": "Manipur",
    "places": [
      {
        "name": "Kangla Fort",
        "city": "Imphal",
        "category": "Forts",
        "summary": "The historic royal centre of Manipur preserves sacred spaces and archaeological remains."
      },
      {
        "name": "Shree Govindajee Temple",
        "city": "Imphal",
        "category": "Temples",
        "summary": "A prominent Vaishnavite temple linked to Manipur’s royal and devotional traditions."
      },
      {
        "name": "Loktak Lake",
        "city": "Bishnupur",
        "category": "Natural & Cultural Landscapes",
        "summary": "A freshwater lake famed for floating phumdi vegetation and lakeside communities."
      },
      {
        "name": "INA Memorial",
        "city": "Moirang",
        "category": "Museums",
        "summary": "A memorial and museum commemorate the Indian National Army’s role at Moirang."
      },
      {
        "name": "Keibul Lamjao National Park",
        "city": "Bishnupur",
        "category": "Natural & Cultural Landscapes",
        "summary": "A floating wetland habitat protecting the endangered sangai deer."
      },
      {
        "name": "Andro Heritage Village",
        "city": "Andro",
        "category": "Cultural Villages",
        "summary": "A village known for traditional pottery and the preservation of local cultural practices."
      }
    ]
  },
  {
    "state": "Meghalaya",
    "places": [
      {
        "name": "Nohkalikai Falls",
        "city": "Sohra",
        "category": "Natural & Cultural Landscapes",
        "summary": "A dramatic waterfall descending from the Khasi Hills into a deep plunge pool."
      },
      {
        "name": "Living Root Bridges",
        "city": "Nongriat",
        "category": "Natural & Cultural Landscapes",
        "summary": "Living bridges shaped by Khasi communities illustrate generations of ecological knowledge."
      },
      {
        "name": "Mawphlang Sacred Grove",
        "city": "Mawphlang",
        "category": "Natural & Cultural Landscapes",
        "summary": "A community-protected forest rooted in Khasi spiritual and conservation traditions."
      },
      {
        "name": "Don Bosco Museum",
        "city": "Shillong",
        "category": "Museums",
        "summary": "A museum presenting the cultures, crafts, and communities of Northeast India."
      },
      {
        "name": "Nartiang Monoliths",
        "city": "Nartiang",
        "category": "Monuments",
        "summary": "Stone memorials preserve the historic traditions of the Jaintia region."
      },
      {
        "name": "Mawlynnong Village",
        "city": "Mawlynnong",
        "category": "Cultural Villages",
        "summary": "A Khasi village recognised for community-led cleanliness and local stewardship."
      }
    ]
  },
  {
    "state": "Mizoram",
    "places": [
      {
        "name": "Reiek Heritage Village",
        "city": "Reiek",
        "category": "Cultural Villages",
        "summary": "Traditional Mizo houses interpret the region’s cultural and architectural heritage."
      },
      {
        "name": "Mizoram State Museum",
        "city": "Aizawl",
        "category": "Museums",
        "summary": "Collections of textiles, tools, and artefacts document Mizo history and culture."
      },
      {
        "name": "Vantawng Falls",
        "city": "Thenzawl",
        "category": "Natural & Cultural Landscapes",
        "summary": "A forest-framed waterfall in the hills near Thenzawl."
      },
      {
        "name": "Solomon’s Temple",
        "city": "Aizawl",
        "category": "Temples",
        "summary": "A prominent contemporary Christian landmark in Mizoram’s capital."
      },
      {
        "name": "Phawngpui National Park",
        "city": "Lawngtlai",
        "category": "Natural & Cultural Landscapes",
        "summary": "The Blue Mountain landscape shelters rich biodiversity and local cultural associations."
      },
      {
        "name": "Tam Dil",
        "city": "Saitual",
        "category": "Natural & Cultural Landscapes",
        "summary": "A wooded lake associated with local folklore and hill-country recreation."
      }
    ]
  },
  {
    "state": "Nagaland",
    "places": [
      {
        "name": "Kisama Heritage Village",
        "city": "Kisama",
        "category": "Cultural Villages",
        "summary": "Traditional morungs represent Naga communities at the annual Hornbill Festival."
      },
      {
        "name": "Khonoma Village",
        "city": "Khonoma",
        "category": "Cultural Villages",
        "summary": "An Angami village known for terraced fields and community conservation."
      },
      {
        "name": "Kohima War Cemetery",
        "city": "Kohima",
        "category": "Monuments",
        "summary": "A memorial to those who died during the Second World War Battle of Kohima."
      },
      {
        "name": "Kachari Ruins",
        "city": "Dimapur",
        "category": "Monuments",
        "summary": "Surviving stone pillars recall the historic Dimasa Kachari kingdom."
      },
      {
        "name": "Nagaland State Museum",
        "city": "Kohima",
        "category": "Museums",
        "summary": "A museum of Naga textiles, ceremonial objects, and traditional livelihoods."
      },
      {
        "name": "Dzukou Valley",
        "city": "Kohima district",
        "category": "Natural & Cultural Landscapes",
        "summary": "A high-altitude valley known for seasonal flowers and community-managed trekking routes."
      }
    ]
  },
  {
    "state": "Odisha",
    "places": [
      {
        "name": "Konark Sun Temple",
        "city": "Konark",
        "category": "Temples",
        "summary": "A UNESCO-listed stone temple conceived as the monumental chariot of Surya."
      },
      {
        "name": "Jagannath Temple",
        "city": "Puri",
        "category": "Temples",
        "summary": "A major pilgrimage centre renowned for its annual Rath Yatra."
      },
      {
        "name": "Lingaraj Temple",
        "city": "Bhubaneswar",
        "category": "Temples",
        "summary": "A landmark of Kalinga temple architecture in Bhubaneswar’s old town."
      },
      {
        "name": "Udayagiri and Khandagiri Caves",
        "city": "Bhubaneswar",
        "category": "Monuments",
        "summary": "Ancient rock-cut Jain chambers preserve inscriptions and sculpted reliefs."
      },
      {
        "name": "Raghurajpur Heritage Village",
        "city": "Raghurajpur",
        "category": "Cultural Villages",
        "summary": "An artisan village celebrated for Pattachitra painting and traditional crafts."
      },
      {
        "name": "Dhauli Shanti Stupa",
        "city": "Dhauli",
        "category": "Monuments",
        "summary": "A peace pagoda overlooking the landscape associated with Ashoka’s Kalinga campaign."
      }
    ]
  },
  {
    "state": "Punjab",
    "places": [
      {
        "name": "Golden Temple",
        "city": "Amritsar",
        "category": "Temples",
        "summary": "Harmandir Sahib is a central Sikh sacred site with a tradition of community service."
      },
      {
        "name": "Jallianwala Bagh",
        "city": "Amritsar",
        "category": "Monuments",
        "summary": "A memorial garden commemorating the victims of the 1919 massacre."
      },
      {
        "name": "Gobindgarh Fort",
        "city": "Amritsar",
        "category": "Forts",
        "summary": "A restored historic fort associated with Maharaja Ranjit Singh’s era."
      },
      {
        "name": "Qila Mubarak",
        "city": "Patiala",
        "category": "Forts",
        "summary": "A fortified palace complex illustrating Patiala’s royal history."
      },
      {
        "name": "Virasat-e-Khalsa",
        "city": "Anandpur Sahib",
        "category": "Museums",
        "summary": "A museum interpreting Sikh history and cultural heritage."
      },
      {
        "name": "Partition Museum",
        "city": "Amritsar",
        "category": "Museums",
        "summary": "Personal testimonies and objects document the human experience of the 1947 Partition."
      }
    ]
  },
  {
    "state": "Rajasthan",
    "places": [
      {
        "name": "Mehrangarh Fort",
        "city": "Jodhpur",
        "category": "Forts",
        "summary": "A Rathore fortress overlooking Jodhpur’s blue lanes."
      },
      {
        "name": "Amber Fort",
        "city": "Amer",
        "category": "Forts",
        "summary": "A UNESCO-listed hill fort with royal courtyards and mirrored interiors."
      },
      {
        "name": "Hawa Mahal",
        "city": "Jaipur",
        "category": "Historical Buildings",
        "summary": "A distinctive screened facade built for the royal women of Jaipur."
      },
      {
        "name": "City Palace, Udaipur",
        "city": "Udaipur",
        "category": "Historical Buildings",
        "summary": "A lakeside palace complex reflecting the history and arts of Mewar."
      },
      {
        "name": "Jaisalmer Fort",
        "city": "Jaisalmer",
        "category": "Forts",
        "summary": "A UNESCO-listed living sandstone fort with homes, temples, and historic lanes."
      },
      {
        "name": "Chittorgarh Fort",
        "city": "Chittorgarh",
        "category": "Forts",
        "summary": "A UNESCO-listed Rajput fortress with towers, palaces, and sacred monuments."
      }
    ]
  },
  {
    "state": "Sikkim",
    "places": [
      {
        "name": "Rumtek Monastery",
        "city": "Rumtek",
        "category": "Historical Buildings",
        "summary": "A major Tibetan Buddhist centre with richly decorated halls and religious art."
      },
      {
        "name": "Pemayangtse Monastery",
        "city": "Pelling",
        "category": "Historical Buildings",
        "summary": "A historic Nyingma monastery associated with Sikkim’s royal and spiritual heritage."
      },
      {
        "name": "Rabdentse Ruins",
        "city": "Pelling",
        "category": "Monuments",
        "summary": "Stone remains mark the former royal capital of Sikkim."
      },
      {
        "name": "Tashiding Monastery",
        "city": "Tashiding",
        "category": "Historical Buildings",
        "summary": "A sacred Buddhist monastery above the confluence of mountain rivers."
      },
      {
        "name": "Tsomgo Lake",
        "city": "East Sikkim",
        "category": "Natural & Cultural Landscapes",
        "summary": "A high-altitude glacial lake with sacred local associations and permit-controlled access."
      },
      {
        "name": "Khangchendzonga National Park",
        "city": "North and West Sikkim",
        "category": "Natural & Cultural Landscapes",
        "summary": "A UNESCO mixed heritage site unites Himalayan biodiversity with sacred cultural landscapes."
      }
    ]
  },
  {
    "state": "Tamil Nadu",
    "places": [
      {
        "name": "Brihadeeswarar Temple",
        "city": "Thanjavur",
        "category": "Temples",
        "summary": "A UNESCO-listed Chola granite temple."
      },
      {
        "name": "Chettinad Heritage Village",
        "city": "Karaikudi",
        "category": "Cultural Villages",
        "summary": "Merchant mansions and traditional Athangudi tile-making preserve Chettinad’s living heritage."
      },
      {
        "name": "Government Museum, Chennai",
        "city": "Chennai",
        "category": "Museums",
        "summary": "Historic galleries preserve Chola bronzes and South Indian antiquities."
      },
      {
        "name": "Meenakshi Amman Temple",
        "city": "Madurai",
        "category": "Temples",
        "summary": "Towering sculpted gopurams surround a major living temple in historic Madurai."
      },
      {
        "name": "Mahabalipuram Monuments",
        "city": "Mahabalipuram",
        "category": "Monuments",
        "summary": "UNESCO-listed Pallava shore temples, rock-cut monuments, and narrative reliefs."
      },
      {
        "name": "Nilgiri Mountain Railway",
        "city": "Mettupalayam to Udhagamandalam",
        "category": "Historical Buildings",
        "summary": "A UNESCO-listed mountain railway traverses the Nilgiri hills with historic engineering."
      }
    ]
  },
  {
    "state": "Telangana",
    "places": [
      {
        "name": "Charminar",
        "city": "Hyderabad",
        "category": "Monuments",
        "summary": "A four-minaret landmark at the heart of Hyderabad’s historic old city."
      },
      {
        "name": "Golconda Fort",
        "city": "Hyderabad",
        "category": "Forts",
        "summary": "A fortified hill complex associated with the Qutb Shahi dynasty."
      },
      {
        "name": "Ramappa Temple",
        "city": "Palampet",
        "category": "Temples",
        "summary": "A UNESCO-listed Kakatiya temple known for carved pillars and lightweight brick construction."
      },
      {
        "name": "Thousand Pillar Temple",
        "city": "Hanamkonda",
        "category": "Temples",
        "summary": "A Kakatiya temple renowned for its sculpted pillars and star-shaped plan."
      },
      {
        "name": "Qutb Shahi Tombs",
        "city": "Hyderabad",
        "category": "Monuments",
        "summary": "Domed royal mausoleums preserve the architecture of the Qutb Shahi rulers."
      },
      {
        "name": "Salar Jung Museum",
        "city": "Hyderabad",
        "category": "Museums",
        "summary": "A major collection of art and decorative objects from India and around the world."
      }
    ]
  },
  {
    "state": "Tripura",
    "places": [
      {
        "name": "Ujjayanta Palace",
        "city": "Agartala",
        "category": "Museums",
        "summary": "A former royal palace now presenting the history and cultures of Northeast India."
      },
      {
        "name": "Neermahal",
        "city": "Melaghar",
        "category": "Historical Buildings",
        "summary": "A royal water palace set within Rudrasagar Lake."
      },
      {
        "name": "Unakoti",
        "city": "Kailashahar",
        "category": "Monuments",
        "summary": "Rock-cut faces and reliefs form a remarkable Shaivite pilgrimage landscape."
      },
      {
        "name": "Tripura Sundari Temple",
        "city": "Udaipur",
        "category": "Temples",
        "summary": "A revered Shakti shrine near the sacred Kalyan Sagar tank."
      },
      {
        "name": "Pilak Archaeological Site",
        "city": "Jolaibari",
        "category": "Monuments",
        "summary": "Sculptures and archaeological remains reveal Buddhist and Hindu artistic traditions."
      },
      {
        "name": "Chabimura",
        "city": "Amarpur",
        "category": "Monuments",
        "summary": "Large rock carvings decorate cliffs along the Gomati River."
      }
    ]
  },
  {
    "state": "Uttar Pradesh",
    "places": [
      {
        "name": "Taj Mahal",
        "city": "Agra",
        "category": "Monuments",
        "summary": "A UNESCO-listed Mughal marble mausoleum."
      },
      {
        "name": "Agra Fort",
        "city": "Agra",
        "category": "Forts",
        "summary": "A UNESCO-listed Mughal fort containing palaces and audience halls."
      },
      {
        "name": "Fatehpur Sikri",
        "city": "Fatehpur Sikri",
        "category": "Monuments",
        "summary": "A UNESCO-listed former Mughal capital built largely in red sandstone."
      },
      {
        "name": "Sarnath",
        "city": "Varanasi",
        "category": "Monuments",
        "summary": "A major Buddhist site where the Buddha delivered his first sermon."
      },
      {
        "name": "Kashi Vishwanath Temple",
        "city": "Varanasi",
        "category": "Temples",
        "summary": "A central Shiva pilgrimage shrine in the living sacred city of Varanasi."
      },
      {
        "name": "Bara Imambara",
        "city": "Lucknow",
        "category": "Historical Buildings",
        "summary": "An eighteenth-century Nawabi complex known for its great hall and labyrinth."
      }
    ]
  },
  {
    "state": "Uttarakhand",
    "places": [
      {
        "name": "Kedarnath Temple",
        "city": "Kedarnath",
        "category": "Temples",
        "summary": "A major Himalayan Shiva shrine reached through a seasonal pilgrimage route."
      },
      {
        "name": "Badrinath Temple",
        "city": "Badrinath",
        "category": "Temples",
        "summary": "An important Vishnu pilgrimage centre in the upper Alaknanda valley."
      },
      {
        "name": "Jageshwar Temples",
        "city": "Jageshwar",
        "category": "Temples",
        "summary": "A cluster of historic stone temples set among Himalayan cedar forests."
      },
      {
        "name": "Katarmal Sun Temple",
        "city": "Katarmal",
        "category": "Temples",
        "summary": "A medieval temple dedicated to the Sun near Almora."
      },
      {
        "name": "Valley of Flowers National Park",
        "city": "Chamoli",
        "category": "Natural & Cultural Landscapes",
        "summary": "A UNESCO-listed alpine valley with seasonal wildflowers and protected trekking routes."
      },
      {
        "name": "Har Ki Pauri",
        "city": "Haridwar",
        "category": "Natural & Cultural Landscapes",
        "summary": "Historic Ganges ghats host pilgrimage rituals and evening aarti."
      }
    ]
  },
  {
    "state": "West Bengal",
    "places": [
      {
        "name": "Victoria Memorial",
        "city": "Kolkata",
        "category": "Museums",
        "summary": "A marble memorial and museum preserving art and colonial-era historical collections."
      },
      {
        "name": "Bishnupur Terracotta Temples",
        "city": "Bishnupur",
        "category": "Temples",
        "summary": "Malla-era temples display intricate terracotta panels and regional architectural forms."
      },
      {
        "name": "Hazarduari Palace",
        "city": "Murshidabad",
        "category": "Museums",
        "summary": "A nineteenth-century palace museum recalling the history of Bengal’s nawabs."
      },
      {
        "name": "Dakshineswar Kali Temple",
        "city": "Kolkata",
        "category": "Temples",
        "summary": "A riverside temple closely associated with Sri Ramakrishna."
      },
      {
        "name": "Darjeeling Himalayan Railway",
        "city": "Darjeeling",
        "category": "Historical Buildings",
        "summary": "A UNESCO-listed narrow-gauge railway famous for its hill engineering."
      },
      {
        "name": "Sundarbans National Park",
        "city": "South 24 Parganas",
        "category": "Natural & Cultural Landscapes",
        "summary": "A UNESCO-listed mangrove ecosystem shaped by tidal rivers and coastal communities."
      }
    ]
  },
  {
    "state": "Andaman and Nicobar Islands",
    "places": [
      {
        "name": "Cellular Jail",
        "city": "Port Blair",
        "category": "Monuments",
        "summary": "A national memorial preserving the history of colonial imprisonment and the freedom struggle."
      },
      {
        "name": "Netaji Subhas Chandra Bose Island",
        "city": "Near Port Blair",
        "category": "Monuments",
        "summary": "Historic administrative ruins recall the islands’ colonial past."
      },
      {
        "name": "Samudrika Naval Marine Museum",
        "city": "Port Blair",
        "category": "Museums",
        "summary": "A museum introducing island ecology, marine life, and regional history."
      },
      {
        "name": "Anthropological Museum",
        "city": "Port Blair",
        "category": "Museums",
        "summary": "Exhibits interpret the islands’ communities; respect restrictions protecting Indigenous peoples."
      },
      {
        "name": "Radhanagar Beach",
        "city": "Swaraj Dweep",
        "category": "Natural & Cultural Landscapes",
        "summary": "A renowned coastal landscape with sand, forest, and sensitive marine habitats."
      },
      {
        "name": "Chidiya Tapu",
        "city": "South Andaman",
        "category": "Natural & Cultural Landscapes",
        "summary": "A coastal birdwatching landscape of mangroves and forest near Port Blair."
      }
    ]
  },
  {
    "state": "Chandigarh",
    "places": [
      {
        "name": "Rock Garden",
        "city": "Chandigarh",
        "category": "Monuments",
        "summary": "Nek Chand’s sculptural environment transforms reclaimed materials into an extensive art landscape."
      },
      {
        "name": "Capitol Complex",
        "city": "Chandigarh",
        "category": "Historical Buildings",
        "summary": "A UNESCO-listed modernist ensemble designed by Le Corbusier."
      },
      {
        "name": "Sukhna Lake",
        "city": "Chandigarh",
        "category": "Natural & Cultural Landscapes",
        "summary": "A reservoir at the foothills of the Shivaliks and an important city landscape."
      },
      {
        "name": "Government Museum and Art Gallery",
        "city": "Chandigarh",
        "category": "Museums",
        "summary": "Collections include Gandhara sculpture, miniature paintings, and modern Indian art."
      },
      {
        "name": "Zakir Hussain Rose Garden",
        "city": "Chandigarh",
        "category": "Natural & Cultural Landscapes",
        "summary": "A major botanical garden within Chandigarh’s planned green spaces."
      },
      {
        "name": "Le Corbusier Centre",
        "city": "Chandigarh",
        "category": "Museums",
        "summary": "A museum documenting the planning and architectural history of Chandigarh."
      }
    ]
  },
  {
    "state": "Dadra and Nagar Haveli and Daman and Diu",
    "places": [
      {
        "name": "Diu Fort",
        "city": "Diu",
        "category": "Forts",
        "summary": "A Portuguese-era coastal fort with bastions facing the Arabian Sea."
      },
      {
        "name": "Moti Daman Fort",
        "city": "Daman",
        "category": "Forts",
        "summary": "Historic fortified streets preserve churches and colonial-era administrative buildings."
      },
      {
        "name": "St. Paul’s Church",
        "city": "Diu",
        "category": "Historical Buildings",
        "summary": "A historic church celebrated for its ornate facade and carved interiors."
      },
      {
        "name": "Naida Caves",
        "city": "Diu",
        "category": "Natural & Cultural Landscapes",
        "summary": "A network of rock passages and sunlit openings near Diu Fort."
      },
      {
        "name": "Tribal Cultural Museum",
        "city": "Silvassa",
        "category": "Museums",
        "summary": "Artefacts and displays interpret the traditions of local tribal communities."
      },
      {
        "name": "Vanganga Lake Garden",
        "city": "Dadra",
        "category": "Natural & Cultural Landscapes",
        "summary": "A landscaped lake and garden in Dadra’s wooded surroundings."
      }
    ]
  },
  {
    "state": "Delhi",
    "places": [
      {
        "name": "Red Fort (Lal Qila)",
        "city": "New Delhi",
        "category": "Forts",
        "summary": "A UNESCO-listed Mughal fort and national landmark."
      },
      {
        "name": "Qutub Minar",
        "city": "Mehrauli",
        "category": "Monuments",
        "summary": "A UNESCO-listed minaret and archaeological complex in southern Delhi."
      },
      {
        "name": "Humayun’s Tomb",
        "city": "New Delhi",
        "category": "Monuments",
        "summary": "A UNESCO-listed Mughal garden tomb that influenced later imperial architecture."
      },
      {
        "name": "India Gate",
        "city": "New Delhi",
        "category": "Monuments",
        "summary": "A prominent war memorial on the ceremonial avenue of the capital."
      },
      {
        "name": "Purana Qila",
        "city": "New Delhi",
        "category": "Forts",
        "summary": "A historic fort associated with the sixteenth-century rulers Humayun and Sher Shah."
      },
      {
        "name": "National Museum",
        "city": "New Delhi",
        "category": "Museums",
        "summary": "Collections trace Indian art and history from ancient civilisations onward."
      }
    ]
  },
  {
    "state": "Jammu and Kashmir",
    "places": [
      {
        "name": "Shalimar Bagh",
        "city": "Srinagar",
        "category": "Historical Buildings",
        "summary": "A Mughal terraced garden overlooking the landscape around Dal Lake."
      },
      {
        "name": "Nishat Bagh",
        "city": "Srinagar",
        "category": "Historical Buildings",
        "summary": "A terraced Mughal garden with water channels and mountain views."
      },
      {
        "name": "Martand Sun Temple",
        "city": "Anantnag",
        "category": "Monuments",
        "summary": "Ruins of an early medieval Sun temple with monumental stone architecture."
      },
      {
        "name": "Mubarak Mandi Palace",
        "city": "Jammu",
        "category": "Historical Buildings",
        "summary": "A royal palace complex illustrating the architectural legacy of the Dogra rulers."
      },
      {
        "name": "Shankaracharya Temple",
        "city": "Srinagar",
        "category": "Temples",
        "summary": "A hilltop Shiva shrine above Srinagar’s historic lake landscape."
      },
      {
        "name": "Dal Lake",
        "city": "Srinagar",
        "category": "Natural & Cultural Landscapes",
        "summary": "A lake landscape shaped by houseboats, floating gardens, and Kashmiri livelihoods."
      }
    ]
  },
  {
    "state": "Ladakh",
    "places": [
      {
        "name": "Leh Palace",
        "city": "Leh",
        "category": "Historical Buildings",
        "summary": "A former royal palace built in the Tibetan architectural tradition."
      },
      {
        "name": "Thiksey Monastery",
        "city": "Thiksey",
        "category": "Historical Buildings",
        "summary": "A large Buddhist monastery with temples and a prominent Maitreya statue."
      },
      {
        "name": "Hemis Monastery",
        "city": "Hemis",
        "category": "Historical Buildings",
        "summary": "A Drukpa Buddhist monastery celebrated for its annual masked-dance festival."
      },
      {
        "name": "Alchi Monastery",
        "city": "Alchi",
        "category": "Historical Buildings",
        "summary": "Ancient temple interiors preserve important Himalayan Buddhist murals."
      },
      {
        "name": "Shanti Stupa",
        "city": "Leh",
        "category": "Monuments",
        "summary": "A hilltop Buddhist peace monument overlooking the Leh valley."
      },
      {
        "name": "Pangong Tso",
        "city": "Eastern Ladakh",
        "category": "Natural & Cultural Landscapes",
        "summary": "A high-altitude lake landscape requiring responsible travel and applicable permits."
      }
    ]
  },
  {
    "state": "Lakshadweep",
    "places": [
      {
        "name": "Minicoy Lighthouse",
        "city": "Minicoy",
        "category": "Historical Buildings",
        "summary": "A nineteenth-century lighthouse recalling the island’s maritime history."
      },
      {
        "name": "Minicoy Island",
        "city": "Minicoy",
        "category": "Cultural Villages",
        "summary": "Island settlements preserve distinctive maritime traditions and local cultural identity."
      },
      {
        "name": "Kavaratti Island",
        "city": "Kavaratti",
        "category": "Natural & Cultural Landscapes",
        "summary": "A coral-island capital shaped by lagoon ecology and seafaring communities."
      },
      {
        "name": "Agatti Island",
        "city": "Agatti",
        "category": "Natural & Cultural Landscapes",
        "summary": "A coral island with a sensitive lagoon and traditional fishing livelihoods."
      },
      {
        "name": "Bangaram Island",
        "city": "Bangaram",
        "category": "Natural & Cultural Landscapes",
        "summary": "A coral atoll destination whose reefs require careful visitor stewardship."
      },
      {
        "name": "Kalpeni Islands",
        "city": "Kalpeni",
        "category": "Natural & Cultural Landscapes",
        "summary": "An island group known for lagoons and the cultural life of its communities."
      }
    ]
  },
  {
    "state": "Puducherry",
    "places": [
      {
        "name": "French Quarter",
        "city": "Puducherry",
        "category": "Cultural Villages",
        "summary": "Historic streets preserve Franco-Tamil urban architecture and cultural exchange."
      },
      {
        "name": "Sri Aurobindo Ashram",
        "city": "Puducherry",
        "category": "Historical Buildings",
        "summary": "A spiritual community founded by Sri Aurobindo and the Mother."
      },
      {
        "name": "Arikamedu",
        "city": "Ariyankuppam",
        "category": "Monuments",
        "summary": "An archaeological settlement associated with ancient Indo-Roman maritime trade."
      },
      {
        "name": "Basilica of the Sacred Heart of Jesus",
        "city": "Puducherry",
        "category": "Historical Buildings",
        "summary": "A Gothic Revival church known for its stained-glass panels."
      },
      {
        "name": "Manakula Vinayagar Temple",
        "city": "Puducherry",
        "category": "Temples",
        "summary": "A historic Ganesha temple within Puducherry’s old town."
      },
      {
        "name": "Karaikal Ammaiyar Temple",
        "city": "Karaikal",
        "category": "Temples",
        "summary": "A shrine dedicated to the Tamil Shaivite saint Karaikal Ammaiyar."
      }
    ]
  }
];
