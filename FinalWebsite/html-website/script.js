"use strict";

const CATEGORIES = [
  "Forts",
  "Museums",
  "Temples",
  "Monuments",
  "Cultural Villages",
  "Historical Buildings",
  "Natural & Cultural Landscapes",
];
const FEATURED = [{"slug":"mysore-palace","name":"Mysore Palace","category":"Historical Buildings","city":"Mysuru","state":"Karnataka","era":"1912 CE · Indo-Saracenic","image":"../src/assets/hero-mysore-palace.jpg","shortDescription":"A grand royal residence renowned for its Indo-Saracenic domes, stained glass ceilings, and luminous evening facade.","history":"Built as the official seat of the Wadiyar dynasty, the present Amba Vilas Palace was redesigned by Henry Irwin in 1912 after an earlier wooden structure burned down.","description":"Visitors walk through carved rosewood doors into ceremonial durbar halls, jewel-toned pavilions, and courtyards lined with hand-painted murals depicting Mysuru's royal heritage.","visitingHours":"Confirm current opening hours, seasonal access, and permit requirements with the destination authority.","entryFee":"Check current entry fees and eligibility with the destination authority; HeritageTrail does not issue admission tickets.","mapsUrl":"https://www.google.com/maps/search/?api=1&query=Mysore+Palace+Mysuru+Karnataka","guidelines":["Remove footwear at designated counters before entering interior halls.","Follow photography restrictions inside ceremonial rooms.","Keep palace gardens free of single-use plastics."],"caption":"Mysore Palace glowing at dusk over its manicured royal gardens in Mysuru.","featured":true},{"slug":"taj-mahal","name":"Taj Mahal","category":"Monuments","city":"Agra","state":"Uttar Pradesh","era":"1632–1653 CE · Mughal","image":"../src/assets/taj-mahal.jpg","shortDescription":"An ivory-white marble mausoleum on the southern bank of the Yamuna, celebrated for symmetrical charbagh gardens.","history":"Commissioned in 1632 by Mughal Emperor Shah Jahan in memory of Mumtaz Mahal, the monument brings together Persian, Islamic, and Indian stone-inlay craftsmanship.","description":"Its translucent Makrana marble shifts tone with the sun from pale rose at dawn to warm gold at dusk, bordered by cypress avenues and reflecting pools.","visitingHours":"Confirm current opening hours, seasonal access, and permit requirements with the destination authority.","entryFee":"Check current entry fees and eligibility with the destination authority; HeritageTrail does not issue admission tickets.","mapsUrl":"https://www.google.com/maps/search/?api=1&query=Taj+Mahal+Agra+India","guidelines":["Use battery-operated shuttles near the monument to protect the marble from emissions.","Wear shoe covers provided before stepping onto the marble plinth.","Avoid touching inlaid pietra dura carvings."],"caption":"Sunrise reflection of the Taj Mahal along its marble water channel in Agra.","featured":true},{"slug":"brihadeeswarar-temple","name":"Brihadeeswarar Temple","category":"Temples","city":"Thanjavur","state":"Tamil Nadu","era":"1010 CE · Chola Dynasty","image":"../src/assets/brihadeeswarar-temple.jpg","shortDescription":"A monumental Chola granite temple crowned by one of the tallest stone vimanas in South India.","history":"Constructed by Emperor Rajaraja Chola I over a thousand years ago, this UNESCO World Heritage living temple showcases precision interlocking granite engineering.","description":"Inside the vast pillared prakaram stand epigraphic Tamil inscriptions, frescoes, bronze traditions, and a colossal monolithic Nandi facing the towering sanctum.","visitingHours":"Confirm current opening hours, seasonal access, and permit requirements with the destination authority.","entryFee":"Check current entry fees and eligibility with the destination authority; HeritageTrail does not issue admission tickets.","mapsUrl":"https://www.google.com/maps/search/?api=1&query=Brihadeeswarar+Temple+Thanjavur+Tamil+Nadu","guidelines":["Dress modestly and maintain silence near active prayer shrines.","Do not lean on or trace ancient Tamil stone inscriptions.","Support certified local guides and traditional artisans near the temple."],"caption":"Golden afternoon light across the granite vimana of Brihadeeswarar Temple, Thanjavur.","featured":true},{"slug":"mehrangarh-fort","name":"Mehrangarh Fort","category":"Forts","city":"Jodhpur","state":"Rajasthan","era":"1459 CE · Rathore Dynasty","image":"../src/assets/mehrangarh-fort.jpg","shortDescription":"A dramatic sandstone fortress rising 120 metres above Jodhpur's historic blue lanes and desert horizon.","history":"Founded by Rao Jodha in 1459, Mehrangarh Fort expanded across centuries into a network of imposing gates, latticed sandstone palaces, and royal museums.","description":"Explore ornate courtyards like Phool Mahal and Moti Mahal, panoramic ramparts lined with historic cannons, and folk music performances celebrating Marwar craft.","visitingHours":"Confirm current opening hours, seasonal access, and permit requirements with the destination authority.","entryFee":"Check current entry fees and eligibility with the destination authority; HeritageTrail does not issue admission tickets.","mapsUrl":"https://www.google.com/maps/search/?api=1&query=Mehrangarh+Fort+Jodhpur+Rajasthan","guidelines":["Stay within marked walkways along high fort ramparts.","Carry a reusable water bottle instead of disposable plastic.","Respect local musicians and craftspeople inside the fort courtyards."],"caption":"Sandstone walls of Mehrangarh Fort overlooking Jodhpur's blue rooftops.","featured":true},{"slug":"hampi-heritage-site","name":"Hampi Heritage Site","category":"Monuments","city":"Hampi","state":"Karnataka","era":"14th–16th Century · Vijayanagara","image":"../src/assets/hampi-ruins.jpg","shortDescription":"Carved stone chariots, temple bazaars, and royal enclosures scattered across surreal granite boulder valleys.","history":"Once the thriving capital of the Vijayanagara Empire, Hampi spanned riverbanks, terraced hills, and sacred centres famous across Asia for trade and architecture.","description":"Highlights include the Vittala Temple stone chariot, musical granite pillars, Lotus Mahal, and sunlit trails connecting centuries-old aqueducts and shrines.","visitingHours":"Confirm current opening hours, seasonal access, and permit requirements with the destination authority.","entryFee":"Check current entry fees and eligibility with the destination authority; HeritageTrail does not issue admission tickets.","mapsUrl":"https://www.google.com/maps/search/?api=1&query=Vittala+Temple+Hampi+Karnataka","guidelines":["Never climb on fragile carved pillars or the Vittala stone chariot.","Use eco-friendly bicycles or electric buggies between ruins.","Keep the Tungabhadra riverbanks clean and free of litter."],"caption":"The Vijayanagara stone chariot framed by granite boulders at Hampi.","featured":true},{"slug":"red-fort","name":"Red Fort (Lal Qila)","category":"Forts","city":"New Delhi","state":"Delhi","era":"1638–1648 CE · Mughal","image":"../src/assets/red-fort.jpg","shortDescription":"Mighty red sandstone ramparts enclosing marble audience halls, gardens, and independence-era museums.","history":"Built by Emperor Shah Jahan when moving the Mughal capital to Shahjahanabad, the Red Fort later became an enduring national symbol of India's independence.","description":"Enter through the vaulted Lahori Gate bazaar into Diwan-i-Am, Rang Mahal, and curated galleries chronicling Indian history and architectural restoration.","visitingHours":"Confirm current opening hours, seasonal access, and permit requirements with the destination authority.","entryFee":"Check current entry fees and eligibility with the destination authority; HeritageTrail does not issue admission tickets.","mapsUrl":"https://www.google.com/maps/search/?api=1&query=Red+Fort+Delhi+India","guidelines":["Follow queue and security rules at Lahori Gate.","Do not scratch or write on historic sandstone walls.","Use public metro transit to reduce congestion around Old Delhi."],"caption":"Lahori Gate and manicured lawns of the Red Fort in morning light.","featured":true},{"slug":"sanchi-stupa","name":"Sanchi Stupa","category":"Monuments","city":"Sanchi","state":"Madhya Pradesh","era":"3rd Century BCE · Mauryan","image":"../src/assets/sanchi-stupa.jpg","shortDescription":"India's oldest surviving stone Buddhist stupa, renowned for its narrative sandstone torana gateways.","history":"Originally commissioned by Emperor Ashoka in the 3rd century BCE, the Great Stupa preserves early Buddhist art, Jataka carvings, and monastic pillars.","description":"Set atop a quiet wooded hilltop, the complex invites slow circumambulation along stone balustrades while studying intricate reliefs carved over two millennia ago.","visitingHours":"Confirm current opening hours, seasonal access, and permit requirements with the destination authority.","entryFee":"Check current entry fees and eligibility with the destination authority; HeritageTrail does not issue admission tickets.","mapsUrl":"https://www.google.com/maps/search/?api=1&query=Sanchi+Stupa+Madhya+Pradesh","guidelines":["Maintain calm, quiet conduct throughout this sacred archaeological hilltop.","Do not sit on or lean against the carved sandstone toranas.","Carry all snack wrappers back to designated hilltop waste bins."],"caption":"Intricately carved gateway and stone dome of the Great Stupa at Sanchi."},{"slug":"chettinad-heritage-village","name":"Chettinad Heritage Village","category":"Cultural Villages","city":"Karaikudi","state":"Tamil Nadu","era":"19th Century · Living Craft","image":"../src/assets/chettinad-village.jpg","shortDescription":"Living heritage lanes of Burma-teak mansions, handmade Athangudi floor tiles, and handloom cotton clusters.","history":"Built by seafaring Nattukottai Chettiar merchant families, villages like Kanadukathan and Athangudi preserve rainwater-harvesting courtyards and artisanal trades.","description":"Walk shaded pillared verandahs, watch artisans press sun-cured geometric cement tiles by hand, and experience regional culinary traditions kept alive by local families.","visitingHours":"Confirm current opening hours, seasonal access, and permit requirements with the destination authority.","entryFee":"Check current entry fees and eligibility with the destination authority; HeritageTrail does not issue admission tickets.","mapsUrl":"https://www.google.com/maps/search/?api=1&query=Kanadukathan+Chettinad+Tamil+Nadu","guidelines":["Ask permission before entering private residential heritage mansions.","Buy crafts directly from Athangudi tile makers and Karaikudi weavers.","Avoid blocking narrow village lanes with large vehicles."],"caption":"Sunlit Burma teak pillars and patterned Athangudi tiles in a Chettinad courtyard."},{"slug":"government-museum-chennai","name":"Government Museum, Chennai","category":"Museums","city":"Chennai","state":"Tamil Nadu","era":"1851 CE · Indo-Saracenic","image":"../src/assets/chennai-museum.jpg","shortDescription":"One of India's oldest public museums, housing celebrated Chola bronzes inside red-brick Indo-Saracenic galleries.","history":"Established in 1851 at the historic Pantheon Complex in Egmore, the museum preserves Amaravati limestone sculptures, ancient coins, and South Indian bronze masterworks.","description":"Set under sprawling banyan trees, its interconnected heritage buildings include the Bronze Gallery, National Art Gallery, and architectural exhibits spanning millennia.","visitingHours":"Confirm current opening hours, seasonal access, and permit requirements with the destination authority.","entryFee":"Check current entry fees and eligibility with the destination authority; HeritageTrail does not issue admission tickets.","mapsUrl":"https://www.google.com/maps/search/?api=1&query=Government+Museum+Egmore+Chennai","guidelines":["Switch camera flash off inside sculpture and painting galleries.","Keep bags checked at the entrance and never touch glass cases.","Leave museum gardens as clean and peaceful as you found them."],"caption":"Red-brick domes and banyan-shaded courtyard of the Government Museum, Chennai."}];
const REGIONS = [{"state":"Andhra Pradesh","places":[{"name":"Tirumala Venkateswara Temple","city":"Tirupati","category":"Temples","summary":"A major Vaishnavite pilgrimage centre on the sacred Tirumala hills."},{"name":"Lepakshi Veerabhadra Temple","city":"Lepakshi","category":"Temples","summary":"Vijayanagara murals, carved pillars, and a monumental Nandi celebrate sixteenth-century artistry."},{"name":"Amaravati Stupa","city":"Amaravati","category":"Monuments","summary":"An ancient Buddhist site associated with the celebrated Amaravati school of sculpture."},{"name":"Undavalli Caves","city":"Undavalli","category":"Monuments","summary":"Rock-cut chambers near the Krishna River include a large reclining Vishnu sculpture."},{"name":"Gandikota Fort","city":"Gandikota","category":"Forts","summary":"A fortified settlement overlooking the dramatic Pennar River gorge."},{"name":"Simhachalam Temple","city":"Visakhapatnam","category":"Temples","summary":"A hilltop temple dedicated to Varaha Lakshmi Narasimha with richly carved architecture."}]},{"state":"Arunachal Pradesh","places":[{"name":"Tawang Monastery","city":"Tawang","category":"Historical Buildings","summary":"A major Gelug Buddhist monastery preserving Himalayan religious art and traditions."},{"name":"Ziro Valley","city":"Ziro","category":"Natural & Cultural Landscapes","summary":"Apatani villages and traditional wet-rice cultivation shape this distinctive cultural landscape."},{"name":"Ita Fort","city":"Itanagar","category":"Forts","summary":"Historic brick fortifications that give Arunachal Pradesh’s capital its name."},{"name":"Golden Pagoda","city":"Namsai","category":"Temples","summary":"A Theravada Buddhist landmark reflecting the cultural traditions of the Tai Khamti community."},{"name":"Dirang Dzong","city":"Dirang","category":"Cultural Villages","summary":"A traditional fortified village with stone houses and Monpa cultural heritage."},{"name":"Bomdila Monastery","city":"Bomdila","category":"Historical Buildings","summary":"A Buddhist monastery set among the mountain settlements of West Kameng."}]},{"state":"Assam","places":[{"name":"Kamakhya Temple","city":"Guwahati","category":"Temples","summary":"A revered Shakti pilgrimage site on Nilachal Hill with distinctive Assamese temple architecture."},{"name":"Rang Ghar","city":"Sivasagar","category":"Historical Buildings","summary":"An Ahom royal pavilion historically used to watch games and ceremonial events."},{"name":"Talatal Ghar","city":"Sivasagar","category":"Historical Buildings","summary":"An Ahom palace complex with surviving brick structures and underground sections."},{"name":"Majuli Satras","city":"Majuli","category":"Cultural Villages","summary":"Vaishnavite monasteries preserve Sattriya dance, mask-making, and river-island traditions."},{"name":"Charaideo Moidams","city":"Charaideo","category":"Monuments","summary":"UNESCO-listed royal burial mounds commemorate the Ahom dynasty."},{"name":"Kaziranga National Park","city":"Golaghat and Nagaon","category":"Natural & Cultural Landscapes","summary":"A UNESCO World Heritage landscape celebrated for one-horned rhinoceroses and wetland biodiversity."}]},{"state":"Bihar","places":[{"name":"Mahabodhi Temple","city":"Bodh Gaya","category":"Temples","summary":"A UNESCO-listed Buddhist pilgrimage complex marking the Buddha’s enlightenment."},{"name":"Nalanda Mahavihara","city":"Nalanda","category":"Monuments","summary":"UNESCO-listed ruins of a major ancient centre of Buddhist learning."},{"name":"Vikramshila Ruins","city":"Antichak","category":"Monuments","summary":"The remains of a Pala-era Buddhist university near the Ganges."},{"name":"Takht Sri Patna Sahib","city":"Patna","category":"Temples","summary":"An important Sikh shrine commemorating the birthplace of Guru Gobind Singh."},{"name":"Barabar Caves","city":"Jehanabad","category":"Monuments","summary":"Mauryan-era rock-cut caves known for exceptionally polished stone interiors."},{"name":"Vishwa Shanti Stupa","city":"Rajgir","category":"Monuments","summary":"A hilltop peace pagoda above the historic Buddhist landscape of Rajgir."}]},{"state":"Chhattisgarh","places":[{"name":"Lakshmana Temple","city":"Sirpur","category":"Temples","summary":"An early brick temple with intricately carved stone doorways in historic Sirpur."},{"name":"Chitrakote Falls","city":"Bastar","category":"Natural & Cultural Landscapes","summary":"A broad waterfall on the Indravati River within Bastar’s cultural landscape."},{"name":"Bhoramdeo Temple","city":"Kabirdham","category":"Temples","summary":"A medieval Shiva temple renowned for detailed stone sculpture."},{"name":"Danteshwari Temple","city":"Dantewada","category":"Temples","summary":"A sacred landmark closely connected with Bastar’s Dussehra traditions."},{"name":"Kanger Valley National Park","city":"Bastar","category":"Natural & Cultural Landscapes","summary":"Forests, limestone caves, and waterfalls shelter rich regional biodiversity."},{"name":"Ratanpur Fort","city":"Ratanpur","category":"Forts","summary":"Ruins of a historic fortified capital associated with the Kalachuri rulers."}]},{"state":"Goa","places":[{"name":"Basilica of Bom Jesus","city":"Old Goa","category":"Historical Buildings","summary":"A UNESCO-listed church containing the relics of Saint Francis Xavier."},{"name":"Se Cathedral","city":"Old Goa","category":"Historical Buildings","summary":"A monumental Portuguese-era cathedral within Goa’s UNESCO church ensemble."},{"name":"Fort Aguada","city":"Candolim","category":"Forts","summary":"A seventeenth-century coastal fort overlooking the Arabian Sea."},{"name":"Chapora Fort","city":"Chapora","category":"Forts","summary":"Hilltop ramparts above the Chapora River and Goa’s northern coastline."},{"name":"Shri Mangeshi Temple","city":"Priol","category":"Temples","summary":"A prominent Goan temple known for its lamp tower and local devotional traditions."},{"name":"Fontainhas","city":"Panaji","category":"Cultural Villages","summary":"Panaji’s historic Latin Quarter preserves colourful houses and narrow old streets."}]},{"state":"Gujarat","places":[{"name":"Rani ki Vav","city":"Patan","category":"Monuments","summary":"A UNESCO-listed stepwell celebrated for its elaborate sculptural programme."},{"name":"Sun Temple, Modhera","city":"Modhera","category":"Temples","summary":"An eleventh-century solar temple with a stepped tank and carved assembly hall."},{"name":"Dholavira","city":"Kutch","category":"Monuments","summary":"A UNESCO-listed Harappan city notable for urban planning and water-management systems."},{"name":"Champaner-Pavagadh Archaeological Park","city":"Panchmahal","category":"Monuments","summary":"A UNESCO-listed ensemble of mosques, fortifications, and sacred hill architecture."},{"name":"Somnath Temple","city":"Prabhas Patan","category":"Temples","summary":"A major Shiva pilgrimage destination on the Saurashtra coast."},{"name":"Sabarmati Ashram","city":"Ahmedabad","category":"Museums","summary":"Mahatma Gandhi’s former ashram preserves the history of India’s independence movement."}]},{"state":"Haryana","places":[{"name":"Sheikh Chilli’s Tomb","city":"Thanesar","category":"Monuments","summary":"A Mughal-era tomb complex with a madrasa and ornamental gardens."},{"name":"Brahma Sarovar","city":"Kurukshetra","category":"Natural & Cultural Landscapes","summary":"A sacred tank central to Kurukshetra’s pilgrimage and festival traditions."},{"name":"Pinjore Gardens","city":"Pinjore","category":"Historical Buildings","summary":"Terraced Mughal-style gardens with pavilions and water channels."},{"name":"Firoz Shah Palace Complex","city":"Hisar","category":"Historical Buildings","summary":"Fourteenth-century palace remains associated with Firoz Shah Tughlaq."},{"name":"Rakhigarhi","city":"Hisar","category":"Monuments","summary":"One of the largest known Harappan settlements in the Indian subcontinent."},{"name":"Surajkund","city":"Faridabad","category":"Monuments","summary":"A historic reservoir known today for its annual international crafts fair."}]},{"state":"Himachal Pradesh","places":[{"name":"Hadimba Devi Temple","city":"Manali","category":"Temples","summary":"A timber-and-stone temple with a tiered roof amid a cedar grove."},{"name":"Kangra Fort","city":"Kangra","category":"Forts","summary":"An ancient hill fortress commanding the valleys of the Kangra region."},{"name":"Tabo Monastery","city":"Tabo","category":"Historical Buildings","summary":"A historic Buddhist monastery preserving ancient murals and earthen architecture."},{"name":"Key Monastery","city":"Spiti","category":"Historical Buildings","summary":"A Tibetan Buddhist monastery rising above the Spiti River valley."},{"name":"Bhuri Singh Museum","city":"Chamba","category":"Museums","summary":"A museum of Chamba’s miniature paintings, inscriptions, and regional arts."},{"name":"Viceregal Lodge","city":"Shimla","category":"Historical Buildings","summary":"A colonial-era landmark now housing the Indian Institute of Advanced Study."}]},{"state":"Jharkhand","places":[{"name":"Baidyanath Temple","city":"Deoghar","category":"Temples","summary":"A major Shiva pilgrimage complex associated with the annual Shravani journey."},{"name":"Maluti Temples","city":"Maluti","category":"Temples","summary":"A village cluster of terracotta temples with distinctive relief decoration."},{"name":"Betla National Park","city":"Latehar","category":"Natural & Cultural Landscapes","summary":"A forest landscape near the historic Palamu forts."},{"name":"Palamu Forts","city":"Palamu","category":"Forts","summary":"Two ruined forts associated with the Chero rulers of the region."},{"name":"Jagannath Temple, Ranchi","city":"Ranchi","category":"Temples","summary":"A hilltop temple inspired by the Jagannath tradition of Odisha."},{"name":"Hundru Falls","city":"Ranchi","category":"Natural & Cultural Landscapes","summary":"The Subarnarekha River drops over a rocky escarpment in the Chota Nagpur plateau."}]},{"state":"Karnataka","places":[{"name":"Mysore Palace","city":"Mysuru","category":"Historical Buildings","summary":"A royal residence celebrated for its Indo-Saracenic architecture."},{"name":"Hampi Heritage Site","city":"Hampi","category":"Monuments","summary":"UNESCO-listed remains of the Vijayanagara capital."},{"name":"Chennakeshava Temple","city":"Belur","category":"Temples","summary":"A UNESCO-listed Hoysala temple with intricate soapstone sculpture."},{"name":"Hoysaleswara Temple","city":"Halebidu","category":"Temples","summary":"A UNESCO-listed temple renowned for elaborate friezes and carved deities."},{"name":"Pattadakal Monuments","city":"Pattadakal","category":"Monuments","summary":"UNESCO-listed Chalukya temples blend northern and southern architectural traditions."},{"name":"Gol Gumbaz","city":"Vijayapura","category":"Monuments","summary":"The mausoleum of Muhammad Adil Shah is famed for its vast dome and whispering gallery."}]},{"state":"Kerala","places":[{"name":"Padmanabhaswamy Temple","city":"Thiruvananthapuram","category":"Temples","summary":"A prominent Vishnu temple combining Kerala and Dravidian architectural traditions."},{"name":"Mattancherry Palace","city":"Kochi","category":"Museums","summary":"A historic palace preserving murals and the legacy of Kochi’s royal family."},{"name":"Fort Kochi","city":"Kochi","category":"Cultural Villages","summary":"Historic waterfront streets reflect centuries of maritime trade and cultural exchange."},{"name":"Bekal Fort","city":"Bekal","category":"Forts","summary":"A large coastal fort with sea-facing ramparts in northern Kerala."},{"name":"Guruvayur Temple","city":"Guruvayur","category":"Temples","summary":"An important Krishna pilgrimage centre with enduring ritual and performing-art traditions."},{"name":"Edakkal Caves","city":"Wayanad","category":"Monuments","summary":"Rock shelters preserve ancient petroglyphs on the Ambukuthi hills."}]},{"state":"Madhya Pradesh","places":[{"name":"Sanchi Stupa","city":"Sanchi","category":"Monuments","summary":"A UNESCO-listed Buddhist monument with carved gateways."},{"name":"Khajuraho Temples","city":"Khajuraho","category":"Temples","summary":"UNESCO-listed Chandela temples celebrated for their stone sculpture."},{"name":"Bhimbetka Rock Shelters","city":"Raisen","category":"Monuments","summary":"UNESCO-listed rock shelters preserve prehistoric paintings and traces of early habitation."},{"name":"Gwalior Fort","city":"Gwalior","category":"Forts","summary":"A hilltop fortress with palaces, temples, and richly decorated stone facades."},{"name":"Jahaz Mahal","city":"Mandu","category":"Historical Buildings","summary":"A palace set between two water bodies in the historic fortified city of Mandu."},{"name":"Mahakaleshwar Temple","city":"Ujjain","category":"Temples","summary":"A major Shiva shrine central to Ujjain’s sacred identity."}]},{"state":"Maharashtra","places":[{"name":"Ajanta Caves","city":"Aurangabad district","category":"Monuments","summary":"UNESCO-listed Buddhist caves preserve extraordinary paintings and sculpted interiors."},{"name":"Ellora Caves","city":"Verul","category":"Monuments","summary":"UNESCO-listed Buddhist, Hindu, and Jain caves include the rock-cut Kailasa temple."},{"name":"Elephanta Caves","city":"Mumbai Harbour","category":"Monuments","summary":"UNESCO-listed island caves feature monumental Shiva sculptures."},{"name":"Chhatrapati Shivaji Maharaj Terminus","city":"Mumbai","category":"Historical Buildings","summary":"A UNESCO-listed railway station combining Victorian Gothic and Indian design."},{"name":"Raigad Fort","city":"Raigad","category":"Forts","summary":"The hill fortress served as the capital of Chhatrapati Shivaji Maharaj."},{"name":"Shaniwar Wada","city":"Pune","category":"Historical Buildings","summary":"Surviving gates and foundations recall the eighteenth-century seat of the Peshwas."}]},{"state":"Manipur","places":[{"name":"Kangla Fort","city":"Imphal","category":"Forts","summary":"The historic royal centre of Manipur preserves sacred spaces and archaeological remains."},{"name":"Shree Govindajee Temple","city":"Imphal","category":"Temples","summary":"A prominent Vaishnavite temple linked to Manipur’s royal and devotional traditions."},{"name":"Loktak Lake","city":"Bishnupur","category":"Natural & Cultural Landscapes","summary":"A freshwater lake famed for floating phumdi vegetation and lakeside communities."},{"name":"INA Memorial","city":"Moirang","category":"Museums","summary":"A memorial and museum commemorate the Indian National Army’s role at Moirang."},{"name":"Keibul Lamjao National Park","city":"Bishnupur","category":"Natural & Cultural Landscapes","summary":"A floating wetland habitat protecting the endangered sangai deer."},{"name":"Andro Heritage Village","city":"Andro","category":"Cultural Villages","summary":"A village known for traditional pottery and the preservation of local cultural practices."}]},{"state":"Meghalaya","places":[{"name":"Nohkalikai Falls","city":"Sohra","category":"Natural & Cultural Landscapes","summary":"A dramatic waterfall descending from the Khasi Hills into a deep plunge pool."},{"name":"Living Root Bridges","city":"Nongriat","category":"Natural & Cultural Landscapes","summary":"Living bridges shaped by Khasi communities illustrate generations of ecological knowledge."},{"name":"Mawphlang Sacred Grove","city":"Mawphlang","category":"Natural & Cultural Landscapes","summary":"A community-protected forest rooted in Khasi spiritual and conservation traditions."},{"name":"Don Bosco Museum","city":"Shillong","category":"Museums","summary":"A museum presenting the cultures, crafts, and communities of Northeast India."},{"name":"Nartiang Monoliths","city":"Nartiang","category":"Monuments","summary":"Stone memorials preserve the historic traditions of the Jaintia region."},{"name":"Mawlynnong Village","city":"Mawlynnong","category":"Cultural Villages","summary":"A Khasi village recognised for community-led cleanliness and local stewardship."}]},{"state":"Mizoram","places":[{"name":"Reiek Heritage Village","city":"Reiek","category":"Cultural Villages","summary":"Traditional Mizo houses interpret the region’s cultural and architectural heritage."},{"name":"Mizoram State Museum","city":"Aizawl","category":"Museums","summary":"Collections of textiles, tools, and artefacts document Mizo history and culture."},{"name":"Vantawng Falls","city":"Thenzawl","category":"Natural & Cultural Landscapes","summary":"A forest-framed waterfall in the hills near Thenzawl."},{"name":"Solomon’s Temple","city":"Aizawl","category":"Temples","summary":"A prominent contemporary Christian landmark in Mizoram’s capital."},{"name":"Phawngpui National Park","city":"Lawngtlai","category":"Natural & Cultural Landscapes","summary":"The Blue Mountain landscape shelters rich biodiversity and local cultural associations."},{"name":"Tam Dil","city":"Saitual","category":"Natural & Cultural Landscapes","summary":"A wooded lake associated with local folklore and hill-country recreation."}]},{"state":"Nagaland","places":[{"name":"Kisama Heritage Village","city":"Kisama","category":"Cultural Villages","summary":"Traditional morungs represent Naga communities at the annual Hornbill Festival."},{"name":"Khonoma Village","city":"Khonoma","category":"Cultural Villages","summary":"An Angami village known for terraced fields and community conservation."},{"name":"Kohima War Cemetery","city":"Kohima","category":"Monuments","summary":"A memorial to those who died during the Second World War Battle of Kohima."},{"name":"Kachari Ruins","city":"Dimapur","category":"Monuments","summary":"Surviving stone pillars recall the historic Dimasa Kachari kingdom."},{"name":"Nagaland State Museum","city":"Kohima","category":"Museums","summary":"A museum of Naga textiles, ceremonial objects, and traditional livelihoods."},{"name":"Dzukou Valley","city":"Kohima district","category":"Natural & Cultural Landscapes","summary":"A high-altitude valley known for seasonal flowers and community-managed trekking routes."}]},{"state":"Odisha","places":[{"name":"Konark Sun Temple","city":"Konark","category":"Temples","summary":"A UNESCO-listed stone temple conceived as the monumental chariot of Surya."},{"name":"Jagannath Temple","city":"Puri","category":"Temples","summary":"A major pilgrimage centre renowned for its annual Rath Yatra."},{"name":"Lingaraj Temple","city":"Bhubaneswar","category":"Temples","summary":"A landmark of Kalinga temple architecture in Bhubaneswar’s old town."},{"name":"Udayagiri and Khandagiri Caves","city":"Bhubaneswar","category":"Monuments","summary":"Ancient rock-cut Jain chambers preserve inscriptions and sculpted reliefs."},{"name":"Raghurajpur Heritage Village","city":"Raghurajpur","category":"Cultural Villages","summary":"An artisan village celebrated for Pattachitra painting and traditional crafts."},{"name":"Dhauli Shanti Stupa","city":"Dhauli","category":"Monuments","summary":"A peace pagoda overlooking the landscape associated with Ashoka’s Kalinga campaign."}]},{"state":"Punjab","places":[{"name":"Golden Temple","city":"Amritsar","category":"Temples","summary":"Harmandir Sahib is a central Sikh sacred site with a tradition of community service."},{"name":"Jallianwala Bagh","city":"Amritsar","category":"Monuments","summary":"A memorial garden commemorating the victims of the 1919 massacre."},{"name":"Gobindgarh Fort","city":"Amritsar","category":"Forts","summary":"A restored historic fort associated with Maharaja Ranjit Singh’s era."},{"name":"Qila Mubarak","city":"Patiala","category":"Forts","summary":"A fortified palace complex illustrating Patiala’s royal history."},{"name":"Virasat-e-Khalsa","city":"Anandpur Sahib","category":"Museums","summary":"A museum interpreting Sikh history and cultural heritage."},{"name":"Partition Museum","city":"Amritsar","category":"Museums","summary":"Personal testimonies and objects document the human experience of the 1947 Partition."}]},{"state":"Rajasthan","places":[{"name":"Mehrangarh Fort","city":"Jodhpur","category":"Forts","summary":"A Rathore fortress overlooking Jodhpur’s blue lanes."},{"name":"Amber Fort","city":"Amer","category":"Forts","summary":"A UNESCO-listed hill fort with royal courtyards and mirrored interiors."},{"name":"Hawa Mahal","city":"Jaipur","category":"Historical Buildings","summary":"A distinctive screened facade built for the royal women of Jaipur."},{"name":"City Palace, Udaipur","city":"Udaipur","category":"Historical Buildings","summary":"A lakeside palace complex reflecting the history and arts of Mewar."},{"name":"Jaisalmer Fort","city":"Jaisalmer","category":"Forts","summary":"A UNESCO-listed living sandstone fort with homes, temples, and historic lanes."},{"name":"Chittorgarh Fort","city":"Chittorgarh","category":"Forts","summary":"A UNESCO-listed Rajput fortress with towers, palaces, and sacred monuments."}]},{"state":"Sikkim","places":[{"name":"Rumtek Monastery","city":"Rumtek","category":"Historical Buildings","summary":"A major Tibetan Buddhist centre with richly decorated halls and religious art."},{"name":"Pemayangtse Monastery","city":"Pelling","category":"Historical Buildings","summary":"A historic Nyingma monastery associated with Sikkim’s royal and spiritual heritage."},{"name":"Rabdentse Ruins","city":"Pelling","category":"Monuments","summary":"Stone remains mark the former royal capital of Sikkim."},{"name":"Tashiding Monastery","city":"Tashiding","category":"Historical Buildings","summary":"A sacred Buddhist monastery above the confluence of mountain rivers."},{"name":"Tsomgo Lake","city":"East Sikkim","category":"Natural & Cultural Landscapes","summary":"A high-altitude glacial lake with sacred local associations and permit-controlled access."},{"name":"Khangchendzonga National Park","city":"North and West Sikkim","category":"Natural & Cultural Landscapes","summary":"A UNESCO mixed heritage site unites Himalayan biodiversity with sacred cultural landscapes."}]},{"state":"Tamil Nadu","places":[{"name":"Brihadeeswarar Temple","city":"Thanjavur","category":"Temples","summary":"A UNESCO-listed Chola granite temple."},{"name":"Chettinad Heritage Village","city":"Karaikudi","category":"Cultural Villages","summary":"Merchant mansions and traditional Athangudi tile-making preserve Chettinad’s living heritage."},{"name":"Government Museum, Chennai","city":"Chennai","category":"Museums","summary":"Historic galleries preserve Chola bronzes and South Indian antiquities."},{"name":"Meenakshi Amman Temple","city":"Madurai","category":"Temples","summary":"Towering sculpted gopurams surround a major living temple in historic Madurai."},{"name":"Mahabalipuram Monuments","city":"Mahabalipuram","category":"Monuments","summary":"UNESCO-listed Pallava shore temples, rock-cut monuments, and narrative reliefs."},{"name":"Nilgiri Mountain Railway","city":"Mettupalayam to Udhagamandalam","category":"Historical Buildings","summary":"A UNESCO-listed mountain railway traverses the Nilgiri hills with historic engineering."}]},{"state":"Telangana","places":[{"name":"Charminar","city":"Hyderabad","category":"Monuments","summary":"A four-minaret landmark at the heart of Hyderabad’s historic old city."},{"name":"Golconda Fort","city":"Hyderabad","category":"Forts","summary":"A fortified hill complex associated with the Qutb Shahi dynasty."},{"name":"Ramappa Temple","city":"Palampet","category":"Temples","summary":"A UNESCO-listed Kakatiya temple known for carved pillars and lightweight brick construction."},{"name":"Thousand Pillar Temple","city":"Hanamkonda","category":"Temples","summary":"A Kakatiya temple renowned for its sculpted pillars and star-shaped plan."},{"name":"Qutb Shahi Tombs","city":"Hyderabad","category":"Monuments","summary":"Domed royal mausoleums preserve the architecture of the Qutb Shahi rulers."},{"name":"Salar Jung Museum","city":"Hyderabad","category":"Museums","summary":"A major collection of art and decorative objects from India and around the world."}]},{"state":"Tripura","places":[{"name":"Ujjayanta Palace","city":"Agartala","category":"Museums","summary":"A former royal palace now presenting the history and cultures of Northeast India."},{"name":"Neermahal","city":"Melaghar","category":"Historical Buildings","summary":"A royal water palace set within Rudrasagar Lake."},{"name":"Unakoti","city":"Kailashahar","category":"Monuments","summary":"Rock-cut faces and reliefs form a remarkable Shaivite pilgrimage landscape."},{"name":"Tripura Sundari Temple","city":"Udaipur","category":"Temples","summary":"A revered Shakti shrine near the sacred Kalyan Sagar tank."},{"name":"Pilak Archaeological Site","city":"Jolaibari","category":"Monuments","summary":"Sculptures and archaeological remains reveal Buddhist and Hindu artistic traditions."},{"name":"Chabimura","city":"Amarpur","category":"Monuments","summary":"Large rock carvings decorate cliffs along the Gomati River."}]},{"state":"Uttar Pradesh","places":[{"name":"Taj Mahal","city":"Agra","category":"Monuments","summary":"A UNESCO-listed Mughal marble mausoleum."},{"name":"Agra Fort","city":"Agra","category":"Forts","summary":"A UNESCO-listed Mughal fort containing palaces and audience halls."},{"name":"Fatehpur Sikri","city":"Fatehpur Sikri","category":"Monuments","summary":"A UNESCO-listed former Mughal capital built largely in red sandstone."},{"name":"Sarnath","city":"Varanasi","category":"Monuments","summary":"A major Buddhist site where the Buddha delivered his first sermon."},{"name":"Kashi Vishwanath Temple","city":"Varanasi","category":"Temples","summary":"A central Shiva pilgrimage shrine in the living sacred city of Varanasi."},{"name":"Bara Imambara","city":"Lucknow","category":"Historical Buildings","summary":"An eighteenth-century Nawabi complex known for its great hall and labyrinth."}]},{"state":"Uttarakhand","places":[{"name":"Kedarnath Temple","city":"Kedarnath","category":"Temples","summary":"A major Himalayan Shiva shrine reached through a seasonal pilgrimage route."},{"name":"Badrinath Temple","city":"Badrinath","category":"Temples","summary":"An important Vishnu pilgrimage centre in the upper Alaknanda valley."},{"name":"Jageshwar Temples","city":"Jageshwar","category":"Temples","summary":"A cluster of historic stone temples set among Himalayan cedar forests."},{"name":"Katarmal Sun Temple","city":"Katarmal","category":"Temples","summary":"A medieval temple dedicated to the Sun near Almora."},{"name":"Valley of Flowers National Park","city":"Chamoli","category":"Natural & Cultural Landscapes","summary":"A UNESCO-listed alpine valley with seasonal wildflowers and protected trekking routes."},{"name":"Har Ki Pauri","city":"Haridwar","category":"Natural & Cultural Landscapes","summary":"Historic Ganges ghats host pilgrimage rituals and evening aarti."}]},{"state":"West Bengal","places":[{"name":"Victoria Memorial","city":"Kolkata","category":"Museums","summary":"A marble memorial and museum preserving art and colonial-era historical collections."},{"name":"Bishnupur Terracotta Temples","city":"Bishnupur","category":"Temples","summary":"Malla-era temples display intricate terracotta panels and regional architectural forms."},{"name":"Hazarduari Palace","city":"Murshidabad","category":"Museums","summary":"A nineteenth-century palace museum recalling the history of Bengal’s nawabs."},{"name":"Dakshineswar Kali Temple","city":"Kolkata","category":"Temples","summary":"A riverside temple closely associated with Sri Ramakrishna."},{"name":"Darjeeling Himalayan Railway","city":"Darjeeling","category":"Historical Buildings","summary":"A UNESCO-listed narrow-gauge railway famous for its hill engineering."},{"name":"Sundarbans National Park","city":"South 24 Parganas","category":"Natural & Cultural Landscapes","summary":"A UNESCO-listed mangrove ecosystem shaped by tidal rivers and coastal communities."}]},{"state":"Andaman and Nicobar Islands","places":[{"name":"Cellular Jail","city":"Port Blair","category":"Monuments","summary":"A national memorial preserving the history of colonial imprisonment and the freedom struggle."},{"name":"Netaji Subhas Chandra Bose Island","city":"Near Port Blair","category":"Monuments","summary":"Historic administrative ruins recall the islands’ colonial past."},{"name":"Samudrika Naval Marine Museum","city":"Port Blair","category":"Museums","summary":"A museum introducing island ecology, marine life, and regional history."},{"name":"Anthropological Museum","city":"Port Blair","category":"Museums","summary":"Exhibits interpret the islands’ communities; respect restrictions protecting Indigenous peoples."},{"name":"Radhanagar Beach","city":"Swaraj Dweep","category":"Natural & Cultural Landscapes","summary":"A renowned coastal landscape with sand, forest, and sensitive marine habitats."},{"name":"Chidiya Tapu","city":"South Andaman","category":"Natural & Cultural Landscapes","summary":"A coastal birdwatching landscape of mangroves and forest near Port Blair."}]},{"state":"Chandigarh","places":[{"name":"Rock Garden","city":"Chandigarh","category":"Monuments","summary":"Nek Chand’s sculptural environment transforms reclaimed materials into an extensive art landscape."},{"name":"Capitol Complex","city":"Chandigarh","category":"Historical Buildings","summary":"A UNESCO-listed modernist ensemble designed by Le Corbusier."},{"name":"Sukhna Lake","city":"Chandigarh","category":"Natural & Cultural Landscapes","summary":"A reservoir at the foothills of the Shivaliks and an important city landscape."},{"name":"Government Museum and Art Gallery","city":"Chandigarh","category":"Museums","summary":"Collections include Gandhara sculpture, miniature paintings, and modern Indian art."},{"name":"Zakir Hussain Rose Garden","city":"Chandigarh","category":"Natural & Cultural Landscapes","summary":"A major botanical garden within Chandigarh’s planned green spaces."},{"name":"Le Corbusier Centre","city":"Chandigarh","category":"Museums","summary":"A museum documenting the planning and architectural history of Chandigarh."}]},{"state":"Dadra and Nagar Haveli and Daman and Diu","places":[{"name":"Diu Fort","city":"Diu","category":"Forts","summary":"A Portuguese-era coastal fort with bastions facing the Arabian Sea."},{"name":"Moti Daman Fort","city":"Daman","category":"Forts","summary":"Historic fortified streets preserve churches and colonial-era administrative buildings."},{"name":"St. Paul’s Church","city":"Diu","category":"Historical Buildings","summary":"A historic church celebrated for its ornate facade and carved interiors."},{"name":"Naida Caves","city":"Diu","category":"Natural & Cultural Landscapes","summary":"A network of rock passages and sunlit openings near Diu Fort."},{"name":"Tribal Cultural Museum","city":"Silvassa","category":"Museums","summary":"Artefacts and displays interpret the traditions of local tribal communities."},{"name":"Vanganga Lake Garden","city":"Dadra","category":"Natural & Cultural Landscapes","summary":"A landscaped lake and garden in Dadra’s wooded surroundings."}]},{"state":"Delhi","places":[{"name":"Red Fort (Lal Qila)","city":"New Delhi","category":"Forts","summary":"A UNESCO-listed Mughal fort and national landmark."},{"name":"Qutub Minar","city":"Mehrauli","category":"Monuments","summary":"A UNESCO-listed minaret and archaeological complex in southern Delhi."},{"name":"Humayun’s Tomb","city":"New Delhi","category":"Monuments","summary":"A UNESCO-listed Mughal garden tomb that influenced later imperial architecture."},{"name":"India Gate","city":"New Delhi","category":"Monuments","summary":"A prominent war memorial on the ceremonial avenue of the capital."},{"name":"Purana Qila","city":"New Delhi","category":"Forts","summary":"A historic fort associated with the sixteenth-century rulers Humayun and Sher Shah."},{"name":"National Museum","city":"New Delhi","category":"Museums","summary":"Collections trace Indian art and history from ancient civilisations onward."}]},{"state":"Jammu and Kashmir","places":[{"name":"Shalimar Bagh","city":"Srinagar","category":"Historical Buildings","summary":"A Mughal terraced garden overlooking the landscape around Dal Lake."},{"name":"Nishat Bagh","city":"Srinagar","category":"Historical Buildings","summary":"A terraced Mughal garden with water channels and mountain views."},{"name":"Martand Sun Temple","city":"Anantnag","category":"Monuments","summary":"Ruins of an early medieval Sun temple with monumental stone architecture."},{"name":"Mubarak Mandi Palace","city":"Jammu","category":"Historical Buildings","summary":"A royal palace complex illustrating the architectural legacy of the Dogra rulers."},{"name":"Shankaracharya Temple","city":"Srinagar","category":"Temples","summary":"A hilltop Shiva shrine above Srinagar’s historic lake landscape."},{"name":"Dal Lake","city":"Srinagar","category":"Natural & Cultural Landscapes","summary":"A lake landscape shaped by houseboats, floating gardens, and Kashmiri livelihoods."}]},{"state":"Ladakh","places":[{"name":"Leh Palace","city":"Leh","category":"Historical Buildings","summary":"A former royal palace built in the Tibetan architectural tradition."},{"name":"Thiksey Monastery","city":"Thiksey","category":"Historical Buildings","summary":"A large Buddhist monastery with temples and a prominent Maitreya statue."},{"name":"Hemis Monastery","city":"Hemis","category":"Historical Buildings","summary":"A Drukpa Buddhist monastery celebrated for its annual masked-dance festival."},{"name":"Alchi Monastery","city":"Alchi","category":"Historical Buildings","summary":"Ancient temple interiors preserve important Himalayan Buddhist murals."},{"name":"Shanti Stupa","city":"Leh","category":"Monuments","summary":"A hilltop Buddhist peace monument overlooking the Leh valley."},{"name":"Pangong Tso","city":"Eastern Ladakh","category":"Natural & Cultural Landscapes","summary":"A high-altitude lake landscape requiring responsible travel and applicable permits."}]},{"state":"Lakshadweep","places":[{"name":"Minicoy Lighthouse","city":"Minicoy","category":"Historical Buildings","summary":"A nineteenth-century lighthouse recalling the island’s maritime history."},{"name":"Minicoy Island","city":"Minicoy","category":"Cultural Villages","summary":"Island settlements preserve distinctive maritime traditions and local cultural identity."},{"name":"Kavaratti Island","city":"Kavaratti","category":"Natural & Cultural Landscapes","summary":"A coral-island capital shaped by lagoon ecology and seafaring communities."},{"name":"Agatti Island","city":"Agatti","category":"Natural & Cultural Landscapes","summary":"A coral island with a sensitive lagoon and traditional fishing livelihoods."},{"name":"Bangaram Island","city":"Bangaram","category":"Natural & Cultural Landscapes","summary":"A coral atoll destination whose reefs require careful visitor stewardship."},{"name":"Kalpeni Islands","city":"Kalpeni","category":"Natural & Cultural Landscapes","summary":"An island group known for lagoons and the cultural life of its communities."}]},{"state":"Puducherry","places":[{"name":"French Quarter","city":"Puducherry","category":"Cultural Villages","summary":"Historic streets preserve Franco-Tamil urban architecture and cultural exchange."},{"name":"Sri Aurobindo Ashram","city":"Puducherry","category":"Historical Buildings","summary":"A spiritual community founded by Sri Aurobindo and the Mother."},{"name":"Arikamedu","city":"Ariyankuppam","category":"Monuments","summary":"An archaeological settlement associated with ancient Indo-Roman maritime trade."},{"name":"Basilica of the Sacred Heart of Jesus","city":"Puducherry","category":"Historical Buildings","summary":"A Gothic Revival church known for its stained-glass panels."},{"name":"Manakula Vinayagar Temple","city":"Puducherry","category":"Temples","summary":"A historic Ganesha temple within Puducherry’s old town."},{"name":"Karaikal Ammaiyar Temple","city":"Karaikal","category":"Temples","summary":"A shrine dedicated to the Tamil Shaivite saint Karaikal Ammaiyar."}]}];
const SITES = [
  ...FEATURED,
  ...REGIONS.flatMap((region) =>
    region.places
      .filter((place) => !FEATURED.some((site) => site.name === place.name && site.state === region.state))
      .map((place) => {
        const slug = `${place.name}-${region.state}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        const category = CATEGORIES.includes(place.category) ? place.category : "Monuments";
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${place.name} ${place.city} ${region.state} India`)}`;
        return {
          slug,
          name: place.name,
          city: place.city,
          state: region.state,
          category,
          era: "Indian Heritage",
          image: "",
          shortDescription: place.summary,
          history: place.summary,
          description: `Explore ${place.name} in ${place.city}, ${region.state}. Respect local customs and protected areas, and consult the destination authority before travelling.`,
          visitingHours: "Confirm current opening hours, seasonal access, and permit requirements with the local authority.",
          entryFee: "Check current entry fees and visitor eligibility with the destination authority; HeritageTrail does not issue admission tickets.",
          mapsUrl,
          guidelines: [
            "Follow local dress codes, photography rules, and staff guidance.",
            "Stay on permitted paths, protect heritage and wildlife, and take litter back with you.",
            "Confirm any travel permits or access restrictions before visiting; support local guides and craftspeople.",
          ],
          caption: `${place.name}, ${place.city}, ${region.state}, India.`,
        };
      }),
  ),
];
const STATES = [...new Set(REGIONS.map((region) => region.state))].sort();
const PRINCIPLES = [
  ["Avoid Littering", "Carry reusable bottles and dispose of waste strictly in designated bins to keep monuments spotless."],
  ["Respect Local Culture & Traditions", "Follow dress codes at active temples, honour community customs, and seek consent before photographing residents."],
  ["Protect Historical Monuments", "Never lean on delicate carvings, climb stone balustrades, or use flash photography on fragile murals."],
  ["Follow Site Rules", "Observe visiting hours, restricted zones, footwear counters, and guidance from monument staff."],
  ["Prevent Heritage Damage", "Do not write on walls, chip stones, or remove relics—every mark erases centuries of history."],
  ["Support Local Communities", "Hire certified local guides, dine at regional eateries, and purchase handmade crafts directly from artisans."],
];
const TEAM = ["RAGHAV S", "RICKY JACK IMMANUVEL R G", "ROHAN R", "SAMRIDDI S"];
const MILESTONES = [
  "Algorithms and computational thinking for heritage search and visit calculations.",
  "Flowcharts, pseudocode, and complexity analysis for portal workflows.",
  "User stories and acceptance criteria for responsible tourism discovery.",
  "Sprint tracking, form validation, billing calculation, and responsive portal assembly.",
];
const KEY = {
  user: "ht_demo_user",
  favourites: "ht_favourites",
  recent: "ht_recent_sites",
  bookings: "ht_demo_bookings",
  feedback: "ht_demo_feedback",
};
const STARTER_FEEDBACK = [];
const app = document.getElementById("app");
let menuOpen = false;
let lightboxIndex = -1;
let feedbackRating = 5;
let authMode = "login";
let authAccounts = [];
const photoLookupPromises = new Map();
const photoLookupQueue = [];
let activePhotoLookups = 0;
let photoObserver;
const GALLERY_PAGE_SIZE = 6;
let galleryCurrentPage = 1;
const STATIC_ASSETS = {};
const HOME_HERO_IMAGE = "../src/assets/hero-mysore-palace.jpg";

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    console.error(`Could not read ${key} from local storage.`, error);
    return fallback;
  }
}
function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Could not save ${key} to local storage.`, error);
    toast("This browser could not save the demo data.");
    return false;
  }
}
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}
function sitePath(site) { return `#/sites/${encodeURIComponent(site.slug)}`; }
function getUser() { return readStore(KEY.user, null); }
function getFavourites() { return readStore(KEY.favourites, []); }
function toggleFavourite(slug) {
  const current = getFavourites();
  const added = !current.includes(slug);
  writeStore(KEY.favourites, added ? [slug, ...current] : current.filter((id) => id !== slug));
  render();
  const site = SITES.find((item) => item.slug === slug);
  toast(`${added ? "Saved" : "Removed"} ${site?.name ?? "site"} ${added ? "to" : "from"} favourites`);
}
function toast(message) {
  document.querySelector(".toast")?.remove();
  const node = document.createElement("div");
  node.className = "toast";
  node.setAttribute("role", "status");
  node.textContent = message;
  document.body.append(node);
  window.setTimeout(() => node.remove(), 3200);
}
function routeInfo() {
  const value = location.hash.slice(1) || "/";
  const [path, query = ""] = value.split("?");
  return { path: path || "/", params: new URLSearchParams(query) };
}
function href(path, query = {}) {
  const search = new URLSearchParams(Object.entries(query).filter(([, value]) => value));
  return `#${path}${search.size ? `?${search}` : ""}`;
}
function staticAsset(path) { return STATIC_ASSETS[path] || path; }
function asset(site) { return site.photo?.thumbnail || staticAsset(site.image || ""); }
function googleMapsEmbedUrl(site) {
  const query = new URL(site.mapsUrl).searchParams.get("query") || `${site.name} ${site.city} ${site.state} India`;
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}
function locationVisual(site, className = "") {
  const heroClass = className === "hero-img" ? " hero-placeholder" : "";
  const status = site.photoLookupFailed ? "Photo search unavailable"
    : site.photoChecked ? "No verified photo found"
      : "Location visual · no confirmed photo";
  return `<div class="site-placeholder ${esc(className)}${heroClass}" data-photo-site="${esc(site.slug)}" data-photo-class="${esc(className)}">
    <span aria-hidden="true">⌖</span><strong>${esc(site.name)}</strong>
    <small>${esc(site.city)}, ${esc(site.state)}</small><small class="location-visual-label">${status}</small>
  </div>`;
}
function imageMarkup(site, className = "") {
  return asset(site)
    ? `<img class="${esc(className)}" src="${esc(asset(site))}" alt="${esc(site.caption || `${site.name}, ${site.city}, ${site.state}`)}" loading="lazy">`
    : locationVisual(site, className);
}
function metadataText(value) {
  return String(value || "").replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|&#160;/g, " ").replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/\s+/g, " ").trim();
}
function photoTerms(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}
const GENERIC_PHOTO_TERMS = new Set([
  "and", "of", "the", "in", "at", "near", "for", "india", "heritage", "site", "complex",
  "memorial", "temple", "monastery", "palace", "fort", "museum", "building", "cave",
  "caves", "church", "mosque", "stupa", "mahal", "gate", "park", "river", "lake",
  "falls", "waterfall", "beach", "city", "shrine", "monument", "hill", "fortress",
  "ruins", "village", "railway", "station", "cathedral", "market", "ancient", "old",
  "new", "place", "rock", "rocks", "garden", "gardens", "island",
]);
function isPlaceSpecificPhoto(page, site) {
  const titleTerms = new Set(photoTerms(page.title || ""));
  const allNameTerms = photoTerms(site.name);
  const distinctiveNameTerms = allNameTerms.filter((term) => term.length > 2 && !GENERIC_PHOTO_TERMS.has(term));
  const nameTerms = distinctiveNameTerms.length ? distinctiveNameTerms : allNameTerms.filter((term) => term.length > 2);
  const requiredMatches = Math.min(2, nameTerms.length);
  const matchingNames = nameTerms.filter((term) => titleTerms.has(term)).length;
  const locationTerms = [...photoTerms(site.city), ...photoTerms(site.state)]
    .filter((term) => term.length > 2 && !GENERIC_PHOTO_TERMS.has(term));
  return requiredMatches > 0 && matchingNames >= requiredMatches
    && locationTerms.some((term) => titleTerms.has(term));
}
async function findCommonsPhoto(site) {
  const query = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: `${site.name} ${site.city} ${site.state}`,
    gsrnamespace: "6",
    gsrlimit: "8",
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "960",
    format: "json",
    origin: "*",
  });
  const response = await fetch(`https://commons.wikimedia.org/w/api.php?${query}`);
  if (!response.ok) throw new Error(`Wikimedia Commons returned HTTP ${response.status}`);
  const result = await response.json();
  if (result.error) throw new Error(`Wikimedia Commons API error: ${result.error.info || "unknown error"}`);
  const pages = Object.values(result.query?.pages || {}).sort((left, right) => (left.index || 0) - (right.index || 0));
  for (const page of pages) {
    const info = page.imageinfo?.[0];
    const metadata = info?.extmetadata || {};
    if (!info?.thumburl || !info?.descriptionurl || !metadata.LicenseShortName?.value) continue;
    if (!info.thumburl.startsWith("https://upload.wikimedia.org/")
      && !info.thumburl.startsWith("https://thumb.wikimedia.org/")) continue;
    if (!info.descriptionurl.startsWith("https://commons.wikimedia.org/wiki/File:")) continue;
    if (!isPlaceSpecificPhoto(page, site)) continue;
    return {
      thumbnail: info.thumburl,
      sourceUrl: info.descriptionurl,
      artist: metadataText(metadata.Artist?.value) || "Wikimedia Commons contributor",
      license: metadataText(metadata.LicenseShortName.value),
      licenseUrl: metadata.LicenseUrl?.value?.startsWith("https://") ? metadata.LicenseUrl.value : "",
    };
  }
  return null;
}
function photoCreditMarkup(site) {
  if (!site.photo) return "";
  const license = site.photo.licenseUrl
    ? `<a href="${esc(site.photo.licenseUrl)}" target="_blank" rel="noopener noreferrer">${esc(site.photo.license)}</a>`
    : esc(site.photo.license);
  return `<a href="${esc(site.photo.sourceUrl)}" target="_blank" rel="noopener noreferrer">Photo: ${esc(site.photo.artist)}</a> · ${license}`;
}
function refreshPlacePhoto(site) {
  for (const placeholder of app.querySelectorAll("[data-photo-site]")) {
    if (placeholder.dataset.photoSite !== site.slug) continue;
    if (!site.photo) {
      if (site.photoChecked) {
        const status = placeholder.querySelector(".location-visual-label");
        if (status) status.textContent = site.photoLookupFailed ? "Photo search unavailable" : "No verified photo found";
      }
      continue;
    }
    const photo = site.photo;
    const image = document.createElement("img");
    image.className = placeholder.dataset.photoClass || "";
    image.src = photo.thumbnail;
    image.alt = `${site.name}, ${site.city}, ${site.state}`;
    image.loading = "lazy";
    image.addEventListener("error", () => {
      console.warn(`Could not load Wikimedia Commons photo for ${site.name}: ${photo.sourceUrl}`);
      if (site.photo === photo) {
        site.photo = null;
        site.photoLookupFailed = true;
        site.photoChecked = true;
        refreshPhotoCredits(site);
      }
      image.replaceWith(createLocationVisual(site, image.className));
    }, { once: true });
    placeholder.replaceWith(image);
  }
  refreshPhotoCredits(site);
}
function createLocationVisual(site, className = "") {
  const wrapper = document.createElement("div");
  wrapper.className = `site-placeholder ${className}${className === "hero-img" ? " hero-placeholder" : ""}`;
  wrapper.dataset.photoSite = site.slug;
  wrapper.dataset.photoClass = className;
  const marker = document.createElement("span");
  marker.setAttribute("aria-hidden", "true");
  marker.textContent = "⌖";
  const name = document.createElement("strong");
  name.textContent = site.name;
  const location = document.createElement("small");
  location.textContent = `${site.city}, ${site.state}`;
  const status = document.createElement("small");
  status.className = "location-visual-label";
  status.textContent = site.photoLookupFailed ? "Photo search unavailable"
    : site.photoChecked ? "No verified photo found"
      : "Location visual · no confirmed photo";
  wrapper.append(marker, name, location, status);
  return wrapper;
}
function refreshPhotoCredits(site) {
  for (const credit of app.querySelectorAll("[data-photo-credit]")) {
    if (credit.dataset.photoCredit !== site.slug) continue;
    credit.innerHTML = photoCreditMarkup(site);
    credit.hidden = !site.photo;
  }
}
function processPhotoLookupQueue() {
  while (activePhotoLookups < 3 && photoLookupQueue.length) {
    const { site, resolve } = photoLookupQueue.shift();
    activePhotoLookups += 1;
    findCommonsPhoto(site).then((photo) => {
      site.photo = photo;
      site.photoChecked = true;
      refreshPlacePhoto(site);
      resolve(photo);
    }).catch((error) => {
      console.warn(`Wikimedia Commons photo lookup failed for ${site.name}.`, error);
      site.photoLookupFailed = true;
      site.photoChecked = true;
      refreshPlacePhoto(site);
      resolve(null);
    }).finally(() => {
      activePhotoLookups -= 1;
      processPhotoLookupQueue();
    });
  }
}
function loadPlacePhoto(site) {
  if (site.image || site.photo) return Promise.resolve(site.photo || null);
  if (photoLookupPromises.has(site.slug)) return photoLookupPromises.get(site.slug);
  const promise = new Promise((resolve) => {
    photoLookupQueue.push({ site, resolve });
    processPhotoLookupQueue();
  });
  photoLookupPromises.set(site.slug, promise);
  return promise;
}
function observePlacePhotos(root = app) {
  if (photoObserver) photoObserver.disconnect();
  const placeholders = root.querySelectorAll("[data-photo-site]");
  if (!("IntersectionObserver" in window)) {
    [...placeholders].slice(0, 3).forEach((placeholder) => {
      const site = SITES.find((item) => item.slug === placeholder.dataset.photoSite);
      if (site) loadPlacePhoto(site);
    });
    return;
  }
  photoObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      const site = SITES.find((item) => item.slug === entry.target.dataset.photoSite);
      if (site) loadPlacePhoto(site);
    }
  }, { rootMargin: "240px 0px" });
  placeholders.forEach((placeholder) => photoObserver.observe(placeholder));
}
function navLink(path, label, activePath) {
  return `<a href="${href(path)}" class="${activePath === path ? "active" : ""}">${label}</a>`;
}
const NAV_ITEMS = [
  ["/", "Home"], ["/explore", "Explore"], ["/visit", "Plan Visit"], ["/gallery", "Gallery"],
  ["/responsible-tourism", "Responsible Travel"], ["/dashboard", "Dashboard"], ["/feedback", "Feedback"],
  ["/about", "About"], ["/contact", "Contact"],
];
function header(activePath) {
  const user = getUser();
  const accountPath = user ? "#/dashboard" : "#/auth";
  return `<header class="header">
    <div class="container header-inner">
      <a class="brand" href="#/" aria-label="HeritageTrail home">
        <span class="brand-mark">H</span><span><span class="brand-title">HeritageTrail</span><span class="brand-subtitle">Discover · Respect · Preserve</span></span>
      </a>
      <nav class="nav" aria-label="Main navigation">${NAV_ITEMS.map(([path, label]) => navLink(path, label, activePath)).join("")}</nav>
      <a class="button outline small-btn" href="${accountPath}">${user ? esc(user.name.split(" ")[0]) : "Sign In"}</a>
      <button class="menu-toggle" type="button" data-action="menu" aria-label="${menuOpen ? "Close menu" : "Open menu"}" aria-expanded="${menuOpen}">${menuOpen ? "✕" : "☰"}</button>
    </div>
    <div class="mobile-menu ${menuOpen ? "open" : ""}"><nav class="container" aria-label="Mobile navigation">
      ${NAV_ITEMS.map(([path, label]) => navLink(path, label, activePath)).join("")}
      <a class="button mt-3" href="${accountPath}">${user ? `Account (${esc(user.name)})` : "Sign In / Register"}</a>
    </nav></div>
  </header>`;
}
function footer() {
  return `<footer class="footer"><div class="container">
    <div class="grid grid-3">
      <div><a class="brand" href="#/"><span class="brand-mark" style="background:var(--gold);color:var(--primary-dark)">H</span><span class="brand-title">HeritageTrail</span></a>
        <p class="mt-3">Local Heritage Discovery and Responsible Tourism Portal. Learn before you travel, respect living traditions, and preserve India's monuments for generations ahead.</p></div>
      <div><h3>Explore Portal</h3><div class="footer-links"><a href="#/explore">Explore Heritage Sites</a><a href="#/visit">Visit Planner & Billing</a><a href="#/gallery">Heritage Gallery</a><a href="#/responsible-tourism">Responsible Tourism</a></div></div>
      <div><h3>Visitor & Project</h3><div class="footer-links"><a href="#/dashboard">Visitor Dashboard</a><a href="#/feedback">Tourist Feedback</a><a href="#/about">About HeritageTrail</a><a href="#/contact">Contact Us</a></div></div>
    </div>
    <div class="copyright"><span>© HeritageTrail · Sri Krishna College of Engineering and Technology, Department of Computer Science.</span><span>Demonstration portal — confirm visitor information with destination authorities; forms use browser-local demo data.</span></div>
  </div></footer>`;
}
function card(site) {
  const saved = getFavourites().includes(site.slug);
  return `<article class="card site-card">
    <div class="site-image">${imageMarkup(site)}
      <span class="photo-credit" data-photo-credit="${esc(site.slug)}" ${site.photo ? "" : "hidden"}>${photoCreditMarkup(site)}</span>
      <button class="icon-button site-favorite ${saved ? "saved" : ""}" type="button" data-action="favorite" data-slug="${esc(site.slug)}" aria-label="${saved ? "Remove" : "Save"} ${esc(site.name)} ${saved ? "from" : "to"} favourites">${saved ? "♥" : "♡"}</button>
      <span class="tag">${esc(site.category)}</span>
    </div>
    <div class="site-card-body">
      <p class="site-location">${esc(site.city)}, ${esc(site.state)}</p><h3>${esc(site.name)}</h3>
      <p class="site-description">${esc(site.shortDescription)}</p>
      <div class="card-bottom"><a class="text-link" href="${sitePath(site)}">Explore guide&nbsp; →</a><span class="muted small">${esc(site.era.split(" · ")[0])}</span></div>
    </div>
  </article>`;
}
function homePage() {
  const featured = SITES.filter((site) => site.featured);
  return `<section class="home-hero">
      <img class="hero-img" src="${esc(staticAsset(HOME_HERO_IMAGE))}" alt="Mysore Palace illuminated at dusk across its lush royal gardens">
      <div class="hero-scrim"></div><div class="container hero-content">
        <p class="eyebrow gold">Local Heritage Discovery · India</p>
        <h1>Discover India's Heritage. Travel Responsibly.</h1>
        <p>Explore forts, temples, palaces, museums, and living craft villages across India. Learn the history before you arrive, plan thoughtfully, and help preserve every landmark.</p>
        <div class="flex wrap gap-3 mt-8"><a class="button hero" href="#/explore">Explore Heritage Sites&nbsp; →</a><a class="button hero-outline" href="#/visit">Plan Your Visit</a></div>
      </div>
    </section>
    <section class="warm stats"><div class="container grid grid-4">
      <div><strong>${STATES.length}</strong><span>States & Union Territories</span></div><div><strong>${SITES.length}</strong><span>Curated Landmarks</span></div>
      <div><strong>${CATEGORIES.length}</strong><span>Heritage Categories</span></div><div><strong>100%</strong><span>Preservation Focus</span></div>
    </div></section>
    <section class="section"><div class="container">
      <div class="flex wrap between items-center gap-4"><div><h2>Featured Heritage Destinations</h2><p class="muted max-2">Iconic palaces, timeless granite temples, and hilltop fortresses with visitor guides and preservation etiquette.</p></div><a class="text-link" href="#/explore">View all ${SITES.length} sites&nbsp; →</a></div>
      <div class="grid grid-3 mt-8">${featured.map(card).join("")}</div>
    </div></section>
    <section class="warm section"><div class="container"><h2>Browse by Heritage Category</h2><p class="muted max-2">Jump straight to the architectural traditions and cultural spaces that inspire your next journey.</p>
      <div class="grid grid-3 mt-6">${CATEGORIES.map((category) => {
        const count = SITES.filter((site) => site.category === category).length;
        return `<a class="card panel flex between items-center" href="${href("/explore", { category })}"><span><strong>${esc(category)}</strong><small class="muted" style="display:block;margin-top:.4rem">${count} curated destination${count === 1 ? "" : "s"}</small></span><span class="text-link">→</span></a>`;
      }).join("")}</div>
    </div></section>
    <section class="section"><div class="container"><h2>Why Travel With HeritageTrail</h2><div class="grid grid-3 mt-8">
      <div><span class="text-link">◈</span><h3 class="mt-3">Context Before You Go</h3><p class="muted">Every landmark page pairs architectural history with guidance to confirm current hours, fees, and access rules with the destination authority.</p></div>
      <div><span class="text-link">◷</span><h3 class="mt-3">Thoughtful Visit Planning</h3><p class="muted">Save favourites to your dashboard, build a demo visit itinerary, and estimate costs using amounts you enter from official sources.</p></div>
      <div><span class="text-link">⌖</span><h3 class="mt-3">Community-First Discovery</h3><p class="muted">Spotlight living cultural villages and regional museums alongside renowned wonders to sustain local artisans.</p></div>
    </div></div></section>`;
}
function explorePage(params) {
  const initialCategory = params.get("category") || "all";
  const initialState = params.get("state") || "all";
  const initialQuery = params.get("q") || "";
  return `<section class="section"><div class="container">
    <div class="max-2"><p class="eyebrow">Heritage Directory</p><h1>Explore India's Heritage Sites</h1><p class="lead muted">Six curated destinations in each of India's 28 states and eight union territories, with heritage guides and map directions.</p></div>
    <div class="filters mt-8">
      <input id="explore-query" class="field" type="search" value="${esc(initialQuery)}" placeholder="Search by State" aria-label="Search heritage sites" list="india-region-search">
      <datalist id="india-region-search">${STATES.map((state) => `<option value="${esc(state)}">`).join("")}</datalist>
      <select id="explore-category" class="field" aria-label="Filter by category"><option value="all">All categories</option>${CATEGORIES.map((item) => `<option ${initialCategory === item ? "selected" : ""} value="${esc(item)}">${esc(item)}</option>`).join("")}</select>
      <select id="explore-state" class="field" aria-label="Filter by location"><option value="all">All states & regions</option>${STATES.map((state) => `<option ${initialState === state ? "selected" : ""} value="${esc(state)}">${esc(state)}</option>`).join("")}</select>
      <button class="button outline" type="button" data-action="reset-explore">↻ Reset</button>
    </div>
    <div class="flex wrap between items-center gap-3 mt-6"><p id="explore-count" class="muted small"></p><div class="chip-row">${CATEGORIES.map((item) => `<button class="chip ${initialCategory === item ? "selected" : ""}" type="button" data-action="category-chip" data-category="${esc(item)}">${esc(item)}</button>`).join("")}</div></div>
    <div id="explore-results" class="grid grid-3 mt-6"></div>
  </div></section>`;
}
function filteredSites(query, category, state) {
  const words = query.trim().toLocaleLowerCase("en-IN").split(/\s+/).filter(Boolean);
  return SITES.filter((site) => {
    const text = `${site.name} ${site.city} ${site.state} ${site.category}`.toLocaleLowerCase("en-IN");
    return (category === "all" || site.category === category) && (state === "all" || site.state === state) && words.every((word) => text.includes(word));
  });
}
function updateExploreResults() {
  const results = document.getElementById("explore-results");
  if (!results) return;
  const query = document.getElementById("explore-query").value;
  const category = document.getElementById("explore-category").value;
  const state = document.getElementById("explore-state").value;
  const found = filteredSites(query, category, state);
  document.getElementById("explore-count").innerHTML = `Showing <strong>${found.length}</strong> of ${SITES.length} heritage sites`;
  results.innerHTML = found.length ? found.map(card).join("") : `<div class="panel center" style="grid-column:1/-1;padding:3rem"><h2>No matching sites found</h2><p class="muted">Try another keyword or clear your filters to browse all curated destinations.</p><button class="button" type="button" data-action="reset-explore">Show all heritage sites</button></div>`;
  document.querySelectorAll(".chip").forEach((button) => button.classList.toggle("selected", button.dataset.category === category));
  observePlacePhotos();
}
function sitePage(site) {
  recordRecent(site.slug);
  const saved = getFavourites().includes(site.slug);
  return `<section class="site-hero">
    ${imageMarkup(site, "hero-img")}
    <span class="photo-credit" data-photo-credit="${esc(site.slug)}" ${site.photo ? "" : "hidden"}>${photoCreditMarkup(site)}</span>
    <div class="hero-scrim"></div><div class="container" style="position:relative;z-index:1;width:min(100% - 2.5rem,76rem);margin-inline:auto"><a href="#/explore">← Back to Explore</a></div>
    <div class="hero-content"><p class="eyebrow gold">${esc(site.category)} · ${esc(site.era)}</p><h1>${esc(site.name)}</h1><p>⌖ ${esc(site.city)}, ${esc(site.state)}, India</p></div>
  </section>
  <section class="section"><div class="container grid site-detail-grid">
    <div><h2>Historical Background</h2><p class="lead muted">${esc(site.history)}</p><h2 class="mt-8">What You Will Experience</h2><p class="lead muted">${esc(site.description)}</p>
      <div class="panel warm mt-8"><h3>Responsible Tourism Guidelines</h3><ul>${site.guidelines.map((rule) => `<li class="mt-3">${esc(rule)}</li>`).join("")}</ul></div>
    </div>
    <aside class="panel"><h3>Visitor Information</h3><p class="muted small">Hours, fees, and permit rules can change. Confirm current details directly with the destination authority; HeritageTrail does not issue tickets.</p>
      <hr><p><strong>Visiting Hours</strong><br><span class="muted">${esc(site.visitingHours)}</span></p><p><strong>Entry Fee</strong><br><span class="muted">${esc(site.entryFee)}</span></p>
      <p><strong>Directions</strong><br><a class="text-link" target="_blank" rel="noopener noreferrer" href="${esc(site.mapsUrl)}">Open in Google Maps ↗</a></p>
      <div class="grid mt-6"><a class="button" href="${href("/visit", { site: site.slug })}">Plan Your Visit</a><button type="button" class="button outline" data-action="favorite" data-slug="${esc(site.slug)}">${saved ? "♥ Saved in Favourites" : "♡ Save to Favourites"}</button></div>
    </aside>
  </div>
  <div class="container mt-8"><section class="panel">
    <h2>Location</h2><p class="muted small">${esc(site.name)}, ${esc(site.city)}, ${esc(site.state)}, India</p>
    <div class="map-frame"><iframe title="Map showing ${esc(site.name)} in ${esc(site.city)}, ${esc(site.state)}" src="${esc(googleMapsEmbedUrl(site))}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>
  </section></div></section>`;
}
function galleryPage() {
  const images = galleryImages();
  const pageCount = Math.max(1, Math.ceil(images.length / GALLERY_PAGE_SIZE));
  galleryCurrentPage = Math.min(galleryCurrentPage, pageCount);
  const startIndex = (galleryCurrentPage - 1) * GALLERY_PAGE_SIZE;
  return `<section class="section"><div class="container"><div class="max-2"><p class="eyebrow">Visual Archive</p><h1>Heritage Gallery of India</h1><p class="lead muted">Browse all ${SITES.length} heritage destinations. Verified Wikimedia Commons photos load as you browse and include source and license attribution. Destinations without a verified photo display a labelled location visual.</p></div>
    <div id="gallery-results" class="grid grid-3 gallery-grid mt-8">${galleryCards(images.slice(startIndex, startIndex + GALLERY_PAGE_SIZE), startIndex)}</div>
    <div id="gallery-pagination" class="mt-6">${galleryPagination(images.length)}</div>
  </div>${lightboxIndex >= 0 ? lightbox(images) : ""}</section>`;
}
function galleryImages() {
  return SITES;
}
function galleryCards(images, startIndex = 0) {
  return images.map((site, index) => `<figure class="card gallery-card"><button class="gallery-image" type="button" data-action="lightbox" data-index="${startIndex + index}" aria-label="View ${esc(site.name)} larger">${imageMarkup(site)}</button><figcaption class="gallery-caption"><p class="site-location">${esc(site.city)}, ${esc(site.state)}</p><h3>${esc(site.name)}</h3><p class="muted small">${esc(site.caption || `${site.name}, ${site.city}, ${site.state}.`)}</p><p class="photo-credit-line" data-photo-credit="${esc(site.slug)}" ${site.photo ? "" : "hidden"}>${photoCreditMarkup(site)}</p></figcaption></figure>`).join("");
}
function galleryPagination(total) {
  const pageCount = Math.ceil(total / GALLERY_PAGE_SIZE);
  if (pageCount <= 1) return "";
  const firstItem = (galleryCurrentPage - 1) * GALLERY_PAGE_SIZE + 1;
  const lastItem = Math.min(galleryCurrentPage * GALLERY_PAGE_SIZE, total);
  const pages = [...new Set([1, pageCount, galleryCurrentPage - 1, galleryCurrentPage, galleryCurrentPage + 1])]
    .filter((page) => page >= 1 && page <= pageCount)
    .sort((left, right) => left - right);
  let previousPage = 0;
  const pageButtons = pages.map((page) => {
    const gap = page - previousPage > 1 ? `<span class="gallery-page-ellipsis" aria-hidden="true">&hellip;</span>` : "";
    previousPage = page;
    const current = page === galleryCurrentPage;
    return `${gap}<button class="button ${current ? "" : "outline"}" type="button" data-action="gallery-page" data-page="${page}" aria-label="Page ${page}" ${current ? 'aria-current="page"' : ""}>${page}</button>`;
  }).join("");
  return `<nav class="gallery-pagination" aria-label="Gallery pagination">
    <button class="button outline" type="button" data-action="gallery-page" data-page="${galleryCurrentPage - 1}" aria-label="Previous page" ${galleryCurrentPage === 1 ? "disabled" : ""}>Previous</button>
    ${pageButtons}
    <button class="button outline" type="button" data-action="gallery-page" data-page="${galleryCurrentPage + 1}" aria-label="Next page" ${galleryCurrentPage === pageCount ? "disabled" : ""}>Next</button>
    <span class="gallery-page-status" aria-live="polite">Showing ${firstItem}&ndash;${lastItem} of ${total} destinations</span>
  </nav>`;
}
function renderGalleryResults() {
  const images = galleryImages();
  const pageCount = Math.max(1, Math.ceil(images.length / GALLERY_PAGE_SIZE));
  galleryCurrentPage = Math.min(galleryCurrentPage, pageCount);
  const startIndex = (galleryCurrentPage - 1) * GALLERY_PAGE_SIZE;
  const results = document.getElementById("gallery-results");
  if (results) results.innerHTML = galleryCards(images.slice(startIndex, startIndex + GALLERY_PAGE_SIZE), startIndex);
  const pagination = document.getElementById("gallery-pagination");
  if (pagination) pagination.innerHTML = galleryPagination(images.length);
  observePlacePhotos();
}
function galleryPhotoCredit(site) {
  return site.photo ? `<p class="photo-credit-line">${photoCreditMarkup(site)}</p>` : "";
}
function lightbox(images) {
  const index = ((lightboxIndex % images.length) + images.length) % images.length;
  const site = images[index];
  return `<div class="lightbox" role="dialog" aria-modal="true" aria-label="${esc(site.name)} preview" data-action="lightbox-backdrop"><div class="lightbox-inner" data-stop>
    <div class="lightbox-photo">${asset(site) ? `<img src="${esc(asset(site))}" alt="${esc(site.caption)}">` : locationVisual(site)}
      <button class="icon-button lightbox-close" type="button" data-action="close-lightbox" aria-label="Close lightbox">✕</button>
      <button class="icon-button" style="position:absolute;top:50%;left:.8rem" type="button" data-action="lightbox-prev" aria-label="Previous image">‹</button>
      <button class="icon-button" style="position:absolute;top:50%;right:.8rem" type="button" data-action="lightbox-next" aria-label="Next image">›</button>
    </div><div class="lightbox-caption"><p class="eyebrow gold">${esc(site.city)}, ${esc(site.state)} · ${index + 1} / ${images.length}</p><h2>${esc(site.name)}</h2><p>${esc(site.caption || `${site.name}, ${site.city}, ${site.state}.`)}</p>${galleryPhotoCredit(site)}<a class="button hero" href="${sitePath(site)}">Read Site Guide</a></div>
  </div></div>`;
}
function aboutPage() {
  return `<section class="dark-band section"><div class="container max-3"><p class="eyebrow gold">About HeritageTrail</p><h1>Connecting Curious Travellers With Living History</h1><p class="lead">HeritageTrail is a Local Heritage Discovery and Responsible Tourism Portal built to help visitors learn before they travel, plan respectful visits, and protect India's cultural landmarks.</p></div></section>
  <section class="section"><div class="container"><div class="grid grid-3">
    <div><span class="text-link">⌖</span><h3>Our Mission</h3><p class="muted">Make historical context, official visitor-information guidance, and local craft villages easy to discover in one calm portal.</p></div>
    <div><span class="text-link">◈</span><h3>Key Objectives</h3><p class="muted">Combine destination exploration, visit planning, pass estimation, and site-specific preservation etiquette before every trip.</p></div>
    <div><span class="text-link">♡</span><h3>Community Benefits</h3><p class="muted">Encourage mindful footfall, cleaner monuments, and direct support for certified local guides and traditional artisans.</p></div>
  </div><div class="grid grid-2 mt-10" style="border-top:1px solid var(--border);padding-top:2rem">
    <div><p class="eyebrow">College Project</p><h2>Team HeritageTrail</h2><p class="muted">Developed by students at Sri Krishna College of Engineering and Technology, Department of Computer Science.</p><div class="panel mt-4"><strong>Team Members</strong><ul>${TEAM.map((name) => `<li class="mt-3">${esc(name)}</li>`).join("")}</ul></div></div>
    <div class="panel warm"><h2>Laboratory Development Milestones</h2><ol>${MILESTONES.map((item) => `<li class="mt-4">${esc(item)}</li>`).join("")}</ol><a class="button mt-4" href="#/contact">Contact Team HeritageTrail</a></div>
  </div></div></section>`;
}
function responsiblePage() {
  return `<section class="dark-band section"><div class="container max-3"><p class="eyebrow gold">Travel With Care</p><h1>Protect the Stories That Brought You Here</h1><p class="lead">India's monuments, temples, and craft villages have survived centuries. Responsible tourism ensures every visit sustains local communities and preserves living history.</p></div></section>
  <section class="section"><div class="container"><div class="grid grid-3">${PRINCIPLES.map(([title, summary], index) => `<article class="card panel"><div class="flex between"><span class="text-link">◈</span><span class="font-display" style="font-size:1.6rem;color:var(--gold)">0${index + 1}</span></div><h3 class="mt-4">${esc(title)}</h3><p class="muted">${esc(summary)}</p></article>`).join("")}</div>
  <div class="panel warm mt-8 flex wrap between items-center gap-4"><div><h2>Ready for a mindful journey?</h2><p class="muted">Browse site-specific etiquette guides across India or prepare your next visit plan.</p></div><div class="flex wrap gap-3"><a class="button" href="#/explore">Explore Heritage Sites</a><a class="button outline" href="#/visit">Plan a Visit</a></div></div></div></section>`;
}
function formField(id, label, type = "text", attrs = "") {
  return `<div class="form-group"><label for="${id}">${label}</label><input id="${id}" class="field" type="${type}" ${attrs}></div>`;
}
function localTodayISO() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
function visitPage(params) {
  const selectedSlug = params.get("site") || "";
  return `<section class="section"><div class="container">
    <div class="max-2"><p class="eyebrow">Visit Planning & Cost Estimate</p><h1>Plan a Thoughtful Heritage Visit</h1><p class="lead muted">Prepare your itinerary, review simulated slot availability, and estimate costs using current amounts you enter from official sources. All bookings are demonstration records saved in your browser.</p></div>
    <div class="grid mt-8" style="grid-template-columns:minmax(0,1.35fr) minmax(18rem,.95fr)">
      <section class="panel"><div class="notice"><strong>Simulated Booking Demo:</strong> Submitting generates a demonstration reference number. No live ticket or payment is processed.</div>
        <form id="visit-form" class="grid mt-6" novalidate>
          <div class="grid grid-2">${formField("visitorName", "Visitor Full Name *", "text", 'placeholder="Enter your full name"')}${formField("visitorEmail", "Email Address *", "email", 'placeholder="name@example.com"')}</div>
          <div class="grid grid-2">${formField("visitorMobile", "Mobile Number (10 digits) *", "tel", 'inputmode="numeric" maxlength="10" placeholder="9876543210"')}
            <div class="form-group"><label for="visitSite">Selected Heritage Site *</label><select class="field" id="visitSite"><option value="">Choose a heritage site</option>${SITES.map((site) => `<option value="${esc(site.slug)}" ${site.slug === selectedSlug ? "selected" : ""}>${esc(site.name)} (${esc(site.state)})</option>`).join("")}</select></div>
          </div>
          <div class="grid grid-3">${formField("visitDate", "Visit Date *", "date", `min="${localTodayISO()}"`)}${formField("visitorCount", "Visitors (1–10) *", "number", 'min="1" max="10" value="2"')}
            <div class="form-group"><label for="visitorCategory">Visitor Category *</label><select id="visitorCategory" class="field"><option>Student</option><option>Family</option><option>Other</option></select></div>
          </div>
          <div class="form-group"><label for="specialRequest">Special Request (optional, max 200 chars)</label><textarea class="field" id="specialRequest" rows="2" maxlength="200" placeholder="Accessibility assistance, student group note, or guide language preference…"></textarea></div>
          <div><label style="font-weight:400"><input type="checkbox" id="visitAgreed"> I agree to avoid littering, respect local culture, and protect historical monuments.</label></div>
          <div id="visit-errors" aria-live="polite"></div><div id="visit-confirmation"></div>
          <div class="flex wrap gap-3"><button class="button" type="submit">Confirm Demo Visit Plan</button><button class="button outline" type="reset">Reset Form</button></div>
        </form>
      </section>
      <aside class="grid">
        <div class="panel"><h2>Slot Availability Demo</h2><div id="visit-preview" class="mt-4"></div></div>
        <div class="dark-band panel"><h3>Before You Travel</h3><ul><li>Carry valid photo ID for student or domestic passes.</li><li class="mt-3">Bring a reusable water bottle—avoid single-use plastic.</li><li class="mt-3">Hire certified local guides to support regional livelihoods.</li></ul></div>
      </aside>
    </div>
    ${billingCalculator()}
  </div></section>`;
}
function updateVisitPreview() {
  const preview = document.getElementById("visit-preview");
  if (!preview) return;
  const site = SITES.find((item) => item.slug === document.getElementById("visitSite").value);
  const date = document.getElementById("visitDate").value;
  preview.innerHTML = site
    ? `${imageMarkup(site)}<span class="photo-credit-line" data-photo-credit="${esc(site.slug)}" ${site.photo ? "" : "hidden"}>${photoCreditMarkup(site)}</span><p class="eyebrow mt-4">${esc(site.category)} · ${esc(site.city)}</p><h3>${esc(site.name)}</h3><p class="muted small">${esc(site.visitingHours)}</p><p class="muted small">${esc(site.entryFee)}</p><div class="notice">${date ? `Slots available on ${esc(date)} (Demo status)` : "Select a date to check demo slots"}</div>`
    : `<p class="muted">Select a destination to review official visitor-information guidance and simulated slot status.</p>`;
  observePlacePhotos(preview);
}
function billingCalculator() {
  return `<section class="panel mt-10" id="billing"><p class="eyebrow">Personal Cost Estimate</p><h2>Plan Your Visit Costs</h2><p class="muted">Enter current prices you have confirmed with official sources. This tool adds only the amounts you provide; it does not quote admission prices, taxes, or fees.</p>
    <div class="grid grid-3 mt-6">${[["cost-entrance", "Entrance / permit costs (₹)"], ["cost-guide", "Guide / local service (₹)"], ["cost-other", "Other costs (₹)"]].map(([id, label]) => `<div class="form-group"><label for="${id}">${label}</label><input id="${id}" class="field visitor-cost" type="number" min="0" step="any" placeholder="0"></div>`).join("")}</div>
    <div class="flex wrap gap-3 mt-4"><button class="button" type="button" data-action="calculate-bill">Calculate Estimate</button><button class="button outline" type="button" data-action="clear-bill">Clear</button></div>
    <div id="bill-summary" class="panel mt-4" style="max-width:24rem;margin-left:auto"><h3>Your Estimate</h3><p class="muted">Enter costs above and choose Calculate Estimate.</p><small class="muted">No payment is collected or stored.</small></div>
  </section>`;
}
function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount);
}
function feedbackPage() {
  const feedback = readStore(KEY.feedback, STARTER_FEEDBACK);
  return `<section class="section"><div class="container grid grid-2">
    <div><p class="eyebrow">Visitor Reflections</p><h1>Share Your Feedback</h1><p class="muted">Rate your visit experience and help fellow travellers discover respectful ways to explore India's monuments. Submitted feedback is stored locally in your browser.</p>
      <form class="panel mt-6 grid" id="feedback-form" novalidate>
        <div><label>Star Rating *</label><div class="rating" role="radiogroup" aria-label="Star rating">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-action="rating" data-rating="${n}" class="${n <= feedbackRating ? "on" : ""}" aria-label="${n} star${n > 1 ? "s" : ""}">★</button>`).join("")}<span id="rating-value">${feedbackRating} / 5</span></div></div>
        ${formField("fbName", "Your Name *")}${formField("fbEmail", "Email Address *", "email")}
        <div class="form-group"><label for="fbSite">Heritage Site Visited</label><select id="fbSite" class="field">${SITES.map((site) => `<option>${esc(site.name)}</option>`).join("")}<option>HeritageTrail Portal</option></select></div>
        <div class="form-group"><label for="fbComment">Written Feedback *</label><textarea class="field" id="fbComment" rows="4" placeholder="Tell us what stood out or how heritage sites can be better preserved…"></textarea></div>
        <div id="feedback-error" class="error" aria-live="polite"></div><button class="button" type="submit">Submit Feedback</button>
      </form>
    </div><div><h2>Recent Visitor Feedback (${feedback.length})</h2><div id="feedback-list" class="grid mt-6">${feedback.length ? feedback.map(feedbackCard).join("") : `<p class="muted">No feedback has been submitted in this browser yet.</p>`}</div></div>
  </div></section>`;
}
function feedbackCard(entry) {
  return `<article class="panel"><div class="flex between"><div><h3>${esc(entry.name)}</h3><p class="text-link small">${esc(entry.siteName)}</p></div><span style="color:var(--gold)">${"★".repeat(entry.rating)}${"☆".repeat(5 - entry.rating)}</span></div><p class="muted">${esc(entry.comment)}</p><small class="muted">${esc(entry.date)}</small></article>`;
}
function contactPage() {
  return `<section class="section"><div class="container grid grid-2">
    <div><p class="eyebrow">Get In Touch</p><h1>Contact Team HeritageTrail</h1><p class="muted">Share a local heritage landmark suggestion, responsible tourism idea, or feedback on our college heritage project.</p>
      <div class="panel mt-6"><div class="notice"><strong>Form Demonstration:</strong> Submissions are validated locally in your browser and are not sent to an external server or stored externally.</div>
        <form id="contact-form" class="grid mt-6" novalidate>
          <div class="grid grid-2">${formField("contactName", "Full Name *")}${formField("contactEmail", "Email Address *", "email")}</div>
          ${formField("contactSubject", "Subject")}
          <div class="form-group"><label for="contactMessage">Message *</label><textarea id="contactMessage" class="field" rows="4"></textarea></div>
          <div id="contact-response" aria-live="polite"></div><div class="flex gap-3"><button class="button" type="submit">Submit Demo</button><button class="button outline" type="reset">Reset</button></div>
        </form>
      </div>
    </div>
    <aside class="panel"><h2>Project Contact</h2><p class="muted small">Reach HeritageTrail through email or our GitHub repository.</p>
      <p class="mt-6"><strong>Project Email</strong><br><a class="text-link" href="mailto:rickyjack857@gmail.com">rickyjack857@gmail.com</a></p>
      <p><strong>College</strong><br><span class="muted">Sri Krishna College of Engineering and Technology, Department of Computer Science.</span></p>
      <p><strong>Social Channels</strong><br><a class="text-link" href="https://github.com/rickyjack857/HeritageTrail" target="_blank" rel="noopener noreferrer">GitHub · HeritageTrail</a></p>
    </aside>
  </div></section>`;
}
function authPage() {
  const user = getUser();
  const register = authMode === "register";
  return `<section class="section"><div class="container" style="max-width:36rem"><div class="center"><p class="eyebrow">Visitor Access</p><h1>${register ? "Create Demo Profile" : "Welcome Back"}</h1><p class="muted">Save favourite monuments, track recently viewed guides, and manage visit plans.</p></div>
    <div class="panel mt-8"><div class="notice"><strong>Demonstration Authentication Only:</strong> Use a made-up password, not a real one. Demo data remains in your browser.</div>
      ${user ? `<div class="panel warm mt-4"><strong>Signed in as ${esc(user.name)}</strong><br><span class="muted">${esc(user.email)}</span><button class="button outline small-btn" style="float:right" data-action="signout" type="button">Sign Out</button></div>` : ""}
      <div class="grid grid-2 mt-6"><button class="button ${!register ? "" : "outline"}" data-action="auth-mode" data-mode="login" type="button">Login</button><button class="button ${register ? "" : "outline"}" data-action="auth-mode" data-mode="register" type="button">Register</button></div>
      <form id="auth-form" class="grid mt-6" autocomplete="off" novalidate>
        ${register ? formField("authName", "Full Name *") : ""}
        ${formField("authEmail", "Email Address *", "email", 'autocomplete="off"')}
        ${register ? formField("authMobile", "Mobile Number (10 digits) *", "tel", 'maxlength="10" inputmode="numeric"') : ""}
        ${formField("authPassword", "Password (min 6 characters) *", "password", 'minlength="6" autocomplete="new-password"')}
        ${register ? formField("authConfirm", "Confirm Password *", "password", 'minlength="6" autocomplete="new-password"') : ""}
        <div id="auth-error" class="error" aria-live="polite"></div><button class="button" type="submit">${register ? "Register (Demo)" : "Sign In (Demo)"}</button>
      </form>
      <button class="button outline mt-4" style="width:100%" type="button" data-action="guest">Continue as Guest</button>
    </div></div></section>`;
}
function dashboardPage() {
  const user = getUser();
  if (!user) return `<section class="section center"><div class="container"><p class="eyebrow">Visitor Dashboard</p><h1>Sign in to view your dashboard</h1><p class="muted">You can sign in or continue as a guest to view saved sites and demo visit plans.</p><a class="button mt-4" href="#/auth">Sign In / Register</a></div></section>`;
  const favourites = SITES.filter((site) => getFavourites().includes(site.slug));
  const recent = readStore(KEY.recent, []).map((slug) => SITES.find((site) => site.slug === slug)).filter(Boolean);
  const bookings = readStore(KEY.bookings, []);
  const readiness = (favourites.length ? 50 : 0) + (bookings.length ? 50 : 0);
  return `<section class="section"><div class="container">
    <div class="dark-band panel flex wrap between items-center gap-4"><div><p class="eyebrow gold">Visitor Dashboard</p><h1>Welcome, ${esc(user.name)}</h1><p>Track favourite destinations, revisit recently viewed guides, and review your simulated heritage visit plans.</p></div><div class="flex gap-3"><a class="button hero" href="#/visit">Plan a Visit</a><button class="button hero-outline" data-action="signout" type="button">Logout</button></div></div>
    <div class="grid grid-3 mt-6">
      <div class="panel"><h3>Profile Summary</h3><p class="muted">${user.mode === "guest" ? "Guest session" : "Demo member"}</p><hr><p>Name <strong style="float:right">${esc(user.name)}</strong></p><p>Email <strong style="float:right">${esc(user.email)}</strong></p><p>Mobile <strong style="float:right">${esc(user.mobile || "—")}</strong></p></div>
      <div class="panel"><h3>Visit Readiness</h3><p class="muted small">Save a destination and create a visit plan.</p><div class="progress mt-4" role="progressbar" aria-valuenow="${readiness}" aria-valuemin="0" aria-valuemax="100"><span style="width:${readiness}%"></span></div><p class="text-link mt-2">${readiness}% out of 100%</p><p class="muted">${favourites.length} saved · ${recent.length} viewed · ${bookings.length} plans</p></div>
      <div class="panel"><h3>Quick Navigation</h3><div class="footer-links"><a href="#/explore">Explore Heritage Sites</a><a href="#/visit">Visit Planner & Billing</a><a href="#/responsible-tourism">Responsible Tourism Guide</a><a href="#/feedback">Share Feedback</a></div></div>
    </div>
    <div class="grid grid-2 mt-6"><div class="panel"><h2>Saved Favourites</h2>${favourites.length ? `<ul class="list-clean">${favourites.map((site) => `<li class="flex between items-center gap-3"><a class="text-link" href="${sitePath(site)}">${esc(site.name)} <span class="muted">· ${esc(site.city)}, ${esc(site.state)}</span></a><button class="button outline small-btn" data-action="favorite" data-slug="${esc(site.slug)}" type="button">Remove</button></li>`).join("")}</ul>` : `<p class="muted mt-4">You haven't saved any heritage sites yet. Tap the heart icon on any site in Explore.</p>`}</div>
    <div class="panel"><h2>Recently Viewed Sites</h2>${recent.length ? `<ul class="list-clean">${recent.map((site) => `<li><a class="text-link" href="${sitePath(site)}">${esc(site.name)}</a><p class="muted small">${esc(site.category)} · ${esc(site.city)}, ${esc(site.state)}</p></li>`).join("")}</ul>` : `<p class="muted mt-4">Open any heritage site guide to see your recently explored destinations here.</p>`}</div></div>
    <div class="panel mt-6"><div class="flex between items-center"><h2>Visit Planning & Demo Bookings</h2><a class="button small-btn" href="#/visit">New Visit Plan</a></div>${bookings.length ? `<div class="table-wrap mt-4"><table><thead><tr><th>Reference</th><th>Destination</th><th>Visit Date</th><th>Visitors</th><th>Status</th></tr></thead><tbody>${bookings.map((item) => `<tr><td>${esc(item.refNumber)}</td><td>${esc(item.siteName)}</td><td>${esc(item.visitDate)}</td><td>${item.visitors} (${esc(item.visitorCategory)})</td><td>Demo Confirmed</td></tr>`).join("")}</tbody></table></div>` : `<p class="muted mt-4">No demo bookings yet. Use the Visit Planner to generate a demonstration booking reference.</p>`}</div>
  </div></section>`;
}
function recordRecent(slug) {
  const recent = readStore(KEY.recent, []);
  writeStore(KEY.recent, [slug, ...recent.filter((id) => id !== slug)].slice(0, 6));
}
function renderPage(path, params) {
  if (path === "/") return homePage();
  if (path === "/explore") return explorePage(params);
  if (path === "/gallery") return galleryPage();
  if (path === "/about") return aboutPage();
  if (path === "/responsible-tourism") return responsiblePage();
  if (path === "/visit") return visitPage(params);
  if (path === "/feedback") return feedbackPage();
  if (path === "/contact") return contactPage();
  if (path === "/auth") return authPage();
  if (path === "/dashboard") return dashboardPage();
  if (path.startsWith("/sites/")) {
    const slug = decodeURIComponent(path.slice("/sites/".length));
    const site = SITES.find((item) => item.slug === slug);
    return site ? sitePage(site) : notFound();
  }
  return notFound();
}
function notFound() {
  return `<section class="error-page"><div><h1>404</h1><h2>Page not found</h2><p class="muted">The page you're looking for doesn't exist or has been moved.</p><a class="button mt-4" href="#/">Go home</a></div></section>`;
}
function render() {
  const { path, params } = routeInfo();
  document.title = path === "/" ? "HeritageTrail | Discover India's Heritage. Travel Responsibly." : `${path.split("/").pop().replaceAll("-", " ")} | HeritageTrail`;
  app.innerHTML = `${header(path)}<main id="main-content">${renderPage(path, params)}</main>${footer()}`;
  if (path === "/explore") updateExploreResults();
  if (path === "/visit") updateVisitPreview();
  observePlacePhotos();
  window.scrollTo(0, 0);
}
function showFormError(id, message) {
  const element = document.getElementById(id);
  if (element) element.innerHTML = message ? `<p class="error">${esc(message)}</p>` : "";
}
function submitVisit(event) {
  event.preventDefault();
  const name = document.getElementById("visitorName").value.trim();
  const email = document.getElementById("visitorEmail").value.trim();
  const mobile = document.getElementById("visitorMobile").value.trim();
  const slug = document.getElementById("visitSite").value;
  const date = document.getElementById("visitDate").value;
  const visitors = Number.parseInt(document.getElementById("visitorCount").value, 10);
  const agreed = document.getElementById("visitAgreed").checked;
  const site = SITES.find((item) => item.slug === slug);
  const errors = [];
  if (name.length < 3 || name.length > 50) errors.push("Enter a full name between 3 and 50 characters.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Enter a valid email address.");
  if (!/^[0-9]{10}$/.test(mobile)) errors.push("Enter a valid 10-digit mobile number.");
  if (!site) errors.push("Please select a heritage destination.");
  if (!date) errors.push("Please choose a visit date.");
  else if (date < localTodayISO()) errors.push("Visit date cannot be in the past.");
  if (!Number.isInteger(visitors) || visitors < 1 || visitors > 10) errors.push("Number of visitors must be between 1 and 10.");
  if (!agreed) errors.push("Please confirm you will follow responsible tourism guidelines.");
  showFormError("visit-errors", errors.join(" "));
  if (errors.length) return;
  const booking = {
    refNumber: `HT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    visitorName: name, email, mobile, siteSlug: site.slug, siteName: site.name, visitDate: date,
    visitors, visitorCategory: document.getElementById("visitorCategory").value,
    createdAt: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    specialRequest: document.getElementById("specialRequest").value.trim(),
  };
  writeStore(KEY.bookings, [booking, ...readStore(KEY.bookings, [])]);
  document.getElementById("visit-confirmation").innerHTML = `<div class="notice mt-4" role="status"><strong>Simulated Booking Confirmed · Reference: ${esc(booking.refNumber)}</strong><p class="mt-2">${esc(site.name)} · ${esc(date)} · ${visitors} visitor(s) · ${esc(booking.visitorCategory)}</p><p class="muted small">${esc(name)} · ${esc(email)}</p><a class="button small-btn" href="#/dashboard">View in Dashboard</a></div>`;
  toast(`Demo visit plan confirmed: ${booking.refNumber}`);
}
function submitFeedback(event) {
  event.preventDefault();
  const name = document.getElementById("fbName").value.trim();
  const email = document.getElementById("fbEmail").value.trim();
  const comment = document.getElementById("fbComment").value.trim();
  if (name.length < 2) return showFormError("feedback-error", "Please enter your name.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showFormError("feedback-error", "Please enter a valid email address.");
  if (comment.length < 10) return showFormError("feedback-error", "Please share at least 10 characters of feedback.");
  const feedback = {
    id: `fb-${Date.now()}`, name, email, siteName: document.getElementById("fbSite").value,
    rating: feedbackRating, comment,
    date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
  };
  const entries = [feedback, ...readStore(KEY.feedback, STARTER_FEEDBACK)];
  writeStore(KEY.feedback, entries);
  document.getElementById("feedback-list").innerHTML = entries.map(feedbackCard).join("");
  document.getElementById("feedback-form").reset();
  feedbackRating = 5;
  document.querySelectorAll(".rating button").forEach((button) => button.classList.toggle("on", Number(button.dataset.rating) <= 5));
  document.getElementById("rating-value").textContent = "5 / 5";
  showFormError("feedback-error", "");
  toast("Thank you! Your demo feedback has been added.");
}
function submitContact(event) {
  event.preventDefault();
  const name = document.getElementById("contactName").value.trim();
  const email = document.getElementById("contactEmail").value.trim();
  const message = document.getElementById("contactMessage").value.trim();
  const response = document.getElementById("contact-response");
  if (name.length < 2) { response.innerHTML = '<p class="error">Please enter your full name.</p>'; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { response.innerHTML = '<p class="error">Please enter a valid email address.</p>'; return; }
  if (message.length < 10) { response.innerHTML = '<p class="error">Please write a message of at least 10 characters.</p>'; return; }
  const subject = document.getElementById("contactSubject").value.trim() || "HeritageTrail";
  response.innerHTML = `<div class="notice" role="status"><strong>Message Validated (Demo)</strong><p>Thank you, ${esc(name)}. Your message about ${esc(subject)} passed form validation in this demonstration preview.</p></div>`;
  toast("Demo contact form validated successfully.");
}
function submitAuth(event) {
  event.preventDefault();
  const email = document.getElementById("authEmail").value.trim().toLowerCase();
  const password = document.getElementById("authPassword").value;
  const error = document.getElementById("auth-error");
  const register = authMode === "register";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { error.textContent = "Enter a valid email address."; return; }
  if (password.length < 6) { error.textContent = "Password must be at least 6 characters."; return; }
  if (register) {
    const name = document.getElementById("authName").value.trim();
    const mobile = document.getElementById("authMobile").value.trim();
    if (name.length < 3) { error.textContent = "Enter your full name (at least 3 characters)."; return; }
    if (!/^[0-9]{10}$/.test(mobile)) { error.textContent = "Enter a valid 10-digit mobile number."; return; }
    if (password !== document.getElementById("authConfirm").value) { error.textContent = "Passwords do not match."; return; }
    const user = { name, email, mobile, mode: "member" };
    if (!writeStore(KEY.user, user)) {
      error.textContent = "This browser could not save your registration. Check your browser storage settings and try again.";
      return;
    }
    authAccounts = authAccounts.filter((account) => account.email !== email);
    authAccounts.push({ email, password, name, mobile });
    authMode = "login";
    location.hash = "#/dashboard";
    toast("Registration successful. You are now signed in.");
    return;
  }
  const account = authAccounts.find((item) => item.email === email && item.password === password);
  if (!account) { error.textContent = "No matching demo account in this page session. Register or continue as guest."; return; }
  const user = { name: account.name, email: account.email, mobile: account.mobile, mode: "member" };
  writeStore(KEY.user, user);
  location.hash = "#/dashboard";
  toast("Signed in to demo session!");
}
function calculateBill() {
  const costs = [...document.querySelectorAll(".visitor-cost")].map((input) => input.value === "" ? 0 : Number(input.value));
  const summary = document.getElementById("bill-summary");
  if (costs.some((amount) => !Number.isFinite(amount) || amount < 0)) {
    summary.innerHTML = '<p class="error" role="alert">Enter non-negative amounts in Indian rupees.</p>';
    return;
  }
  const total = costs.reduce((sum, amount) => sum + amount, 0);
  summary.innerHTML = `<h3>Your Estimate</h3><p class="flex between"><span>Total of entered costs</span><strong>${formatINR(total)}</strong></p><small class="muted">Based only on your entries. No taxes or additional charges are added.</small>`;
}
function clearBill() {
  document.querySelectorAll(".visitor-cost").forEach((input) => { input.value = ""; });
  document.getElementById("bill-summary").innerHTML = "<h3>Your Estimate</h3><p class='muted'>Enter costs above and choose Calculate Estimate.</p><small class='muted'>No payment is collected or stored.</small>";
}
app.addEventListener("input", (event) => {
  if (["explore-query", "explore-category", "explore-state"].includes(event.target.id)) updateExploreResults();
  if (event.target.id === "visitMobile") event.target.value = event.target.value.replace(/\D/g, "").slice(0, 10);
  if (event.target.id === "visitSite" || event.target.id === "visitDate") updateVisitPreview();
});
app.addEventListener("change", (event) => {
  if (["explore-category", "explore-state", "visitSite", "visitDate"].includes(event.target.id)) {
    if (event.target.id.startsWith("explore-")) updateExploreResults();
    else updateVisitPreview();
  }
});
app.addEventListener("submit", (event) => {
  if (event.target.id === "visit-form") submitVisit(event);
  if (event.target.id === "feedback-form") submitFeedback(event);
  if (event.target.id === "contact-form") submitContact(event);
  if (event.target.id === "auth-form") submitAuth(event);
});
app.addEventListener("reset", (event) => {
  if (event.target.id === "visit-form") {
    window.setTimeout(() => {
      showFormError("visit-errors", "");
      document.getElementById("visit-confirmation").innerHTML = "";
      updateVisitPreview();
    }, 0);
  }
  if (event.target.id === "contact-form") window.setTimeout(() => { document.getElementById("contact-response").innerHTML = ""; }, 0);
});
app.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  if (action === "lightbox-backdrop" && event.target.closest("[data-stop]")) return;
  if (action === "menu") { menuOpen = !menuOpen; render(); }
  if (action === "favorite") { event.preventDefault(); toggleFavourite(button.dataset.slug); }
  if (action === "reset-explore") {
    document.getElementById("explore-query").value = "";
    document.getElementById("explore-category").value = "all";
    document.getElementById("explore-state").value = "all";
    updateExploreResults();
  }
  if (action === "category-chip") {
    const select = document.getElementById("explore-category");
    select.value = select.value === button.dataset.category ? "all" : button.dataset.category;
    updateExploreResults();
  }
  if (action === "gallery-page") {
    const page = Number(button.dataset.page);
    const pageCount = Math.ceil(galleryImages().length / GALLERY_PAGE_SIZE);
    if (Number.isInteger(page) && page >= 1 && page <= pageCount) {
      galleryCurrentPage = page;
      renderGalleryResults();
      document.querySelector(`#gallery-pagination [data-page="${page}"]`)?.focus();
    }
  }
  if (action === "lightbox") { lightboxIndex = Number(button.dataset.index); render(); }
  if (action === "close-lightbox" || action === "lightbox-backdrop") { lightboxIndex = -1; render(); }
  if (action === "lightbox-prev") { lightboxIndex -= 1; render(); }
  if (action === "lightbox-next") { lightboxIndex += 1; render(); }
  if (action === "auth-mode") { authMode = button.dataset.mode; render(); }
  if (action === "guest") {
    writeStore(KEY.user, { name: "Guest", email: "guest@heritagetrail.demo", mode: "guest" });
    location.hash = "#/dashboard";
  }
  if (action === "signout") { writeStore(KEY.user, null); location.hash = "#/auth"; render(); toast("Signed out of demo session"); }
  if (action === "rating") {
    feedbackRating = Number(button.dataset.rating);
    document.querySelectorAll(".rating button").forEach((star) => star.classList.toggle("on", Number(star.dataset.rating) <= feedbackRating));
    document.getElementById("rating-value").textContent = `${feedbackRating} / 5`;
  }
  if (action === "calculate-bill") calculateBill();
  if (action === "clear-bill") clearBill();
});
app.addEventListener("click", (event) => {
  if (event.target.matches(".lightbox [data-stop]") || event.target.closest(".lightbox [data-stop]")) return;
  if (event.target.classList.contains("lightbox")) { lightboxIndex = -1; render(); }
});
window.addEventListener("keydown", (event) => {
  if (lightboxIndex < 0) return;
  if (event.key === "Escape") { lightboxIndex = -1; render(); }
  if (event.key === "ArrowRight") { lightboxIndex += 1; render(); }
  if (event.key === "ArrowLeft") { lightboxIndex -= 1; render(); }
});
window.addEventListener("hashchange", () => { menuOpen = false; render(); });
render();
