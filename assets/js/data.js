/* AskPasa sample data.
   Every business below is fictional sample content for the prototype.
   Phone numbers are placeholders. Replace this file with API data from the backend. */
(function () {
  var AP = (window.AP = window.AP || {});

  AP.categories = [
    { slug: 'restaurants', name: 'Restaurants & Cafés', short: 'Restaurants', icon: 'utensils', img: 'photo-1694923450868-b432a8ee52aa', blurb: 'Nepali, Newari and Thakali kitchens, cafés, sweet shops and momo stalls.', subs: [['nepali-newari', 'Nepali & Newari'], ['thakali', 'Thakali kitchens'], ['momo-fast-food', 'Momo & fast food'], ['cafes', 'Cafés & bakeries'], ['sweets', 'Sweets & snacks']] },
    { slug: 'shopping', name: 'Shopping & Retail', short: 'Shopping', icon: 'bag', img: 'photo-1765784607115-022fa2ab6648', blurb: 'Groceries, clothing, handicrafts and everyday shops.', subs: [['grocery', 'Grocery & supermarkets'], ['clothing', 'Clothing & fabric'], ['handicrafts', 'Handicrafts & gifts'], ['electronics', 'Electronics & mobiles']] },
    { slug: 'healthcare', name: 'Healthcare', short: 'Healthcare', icon: 'health', img: 'photo-1758691462878-6edc3d3da1be', blurb: 'Clinics, dentists, physiotherapy, eye care and pharmacies.', subs: [['hospitals', 'Hospitals'], ['clinics', 'Clinics & doctors'], ['children', 'Child health'], ['ambulance', 'Ambulance services'], ['dental', 'Dental'], ['eye-care', 'Eye care'], ['physiotherapy', 'Physiotherapy'], ['pharmacies', 'Pharmacies']] },
    { slug: 'education', name: 'Education', short: 'Education', icon: 'cap', img: 'photo-1509062522246-3755977927d7', blurb: 'Tuition centres, language institutes, computer training and preschools.', subs: [['tuition', 'Tuition & coaching'], ['language', 'Language institutes'], ['computer', 'Computer training'], ['preschools', 'Preschools & schools'], ['colleges', 'Colleges']] },
    { slug: 'automotive', name: 'Automotive', short: 'Automotive', icon: 'car', img: 'photo-1615906655593-ad0386982a0f', blurb: 'Garages, tyre shops, servicing and vehicle rentals.', subs: [['garages', 'Garages & servicing'], ['tyres', 'Tyres & alignment'], ['towing', 'Towing & roadside help'], ['rentals', 'Vehicle rental'], ['showrooms', 'Showrooms']] },
    { slug: 'real-estate', name: 'Real Estate', short: 'Real Estate', icon: 'home', img: 'photo-1784853879843-f3c5aacf2569', blurb: 'Apartments, houses and land for rent or sale.', subs: [['apartments', 'Apartments & flats'], ['houses', 'Houses'], ['land', 'Land & plots'], ['agents', 'Agents & brokers']] },
    { slug: 'hotels', name: 'Hotels & Stays', short: 'Hotels', icon: 'bed', img: 'photo-1611892440504-42a792e24d32', blurb: 'Hotels, hostels, guest houses and homestays.', subs: [['hotels', 'Hotels'], ['hostels', 'Hostels'], ['guest-houses', 'Guest houses & lodges'], ['homestays', 'Homestays']] },
    { slug: 'travel', name: 'Travel & Tours', short: 'Travel', icon: 'compass', img: 'photo-1610997686651-98492fd08108', blurb: 'Tour operators, ticketing, trekking and adventure sports.', subs: [['tour-operators', 'Tour operators'], ['ticketing', 'Ticketing'], ['trekking', 'Trekking'], ['adventure', 'Adventure sports'], ['safari', 'Jungle safari']] },
    { slug: 'home-services', name: 'Home Services', short: 'Home Services', icon: 'wrench', img: 'photo-1621905251189-08b45d6a269e', blurb: 'Electricians, plumbers, hardware and repairs.', subs: [['electricians', 'Electricians'], ['plumbers', 'Plumbers'], ['hardware', 'Hardware & paints'], ['appliance-repair', 'Appliance repair'], ['cleaning', 'Cleaning']] },
    { slug: 'professional', name: 'Professional Services', short: 'Professional', icon: 'briefcase', img: 'photo-1497366811353-6870744d04b2', blurb: 'Accountants, lawyers, printing and consultancies.', subs: [['accountants', 'Accountants & tax'], ['lawyers', 'Lawyers'], ['printing', 'Printing & design'], ['consultancies', 'Consultancies']] },
    { slug: 'it', name: 'IT & Technology', short: 'IT & Tech', icon: 'laptop', img: 'photo-1515378791036-0648a3ef77b2', blurb: 'Phone and laptop repair, software and web companies.', subs: [['mobile-repair', 'Mobile repair'], ['computer-repair', 'Laptop & computer repair'], ['software', 'Software & web'], ['internet', 'Internet providers']] },
    { slug: 'beauty', name: 'Beauty & Wellness', short: 'Beauty', icon: 'scissors', img: 'photo-1634449571010-02389ed0f9b0', blurb: 'Beauty parlours, barbers, spas and massage.', subs: [['parlours', 'Beauty parlours'], ['barbers', 'Barbers'], ['spas', 'Spa & massage'], ['fitness', 'Gyms & fitness']] },
    { slug: 'finance', name: 'Banking & Finance', short: 'Finance', icon: 'bank', img: 'photo-1556761175-4b46a572b786', blurb: 'Cooperatives, remittance and financial services.', subs: [['banks', 'Banks'], ['cooperatives', 'Cooperatives'], ['remittance', 'Remittance'], ['insurance', 'Insurance']] }
  ];

  // Sub-categories: [slug, name] pairs become { slug, name } objects.
  AP.categories.forEach(function (c) { c.subs = (c.subs || []).map(function (x) { return { slug: x[0], name: x[1] }; }); });

  /* National helpline numbers, shown at the bottom of emergency.html.
     Check every number with the authority before launch. */
  AP.emergency = [
    { name: 'Police', number: '100', icon: 'shield', note: 'Nepal Police emergency' },
    { name: 'Fire brigade', number: '101', icon: 'flame', note: 'Fire and rescue' },
    { name: 'Ambulance', number: '102', icon: 'health', note: 'Ambulance service' },
    { name: 'Traffic police', number: '103', icon: 'car', note: 'Road accidents and traffic' },
    { name: 'Tourist police', number: '1144', icon: 'compass', note: 'Help for visitors' },
    { name: 'Child helpline', number: '1098', icon: 'user', note: 'Children at risk' },
    { name: 'Women’s helpline', number: '1145', icon: 'phone', note: 'National Women Commission' }
  ];

  AP.cities = [
    { slug: 'kathmandu', name: 'Kathmandu', province: 'Bagmati Province', img: 'photo-1605640840605-14ac1855827b', blurb: 'The capital and the busiest business hub in the country.' },
    { slug: 'lalitpur', name: 'Lalitpur', province: 'Bagmati Province', img: 'photo-1663060010422-a4b846aa1037', blurb: 'Patan’s craft quarters, offices in Jhamsikhel and Pulchowk.' },
    { slug: 'bhaktapur', name: 'Bhaktapur', province: 'Bagmati Province', img: 'photo-1618851142562-ff30d09313a9', blurb: 'Heritage city of potters, woodcarvers and homestays.' },
    { slug: 'pokhara', name: 'Pokhara', province: 'Gandaki Province', img: 'photo-1562462181-b228e3cff9ad', blurb: 'Lakeside hotels, adventure sports and travel services.' },
    { slug: 'bharatpur', name: 'Bharatpur', province: 'Bagmati Province', img: 'photo-1636513988093-126e51dee32d', blurb: 'Chitwan’s commercial centre at the crossroads of the Terai.' },
    { slug: 'biratnagar', name: 'Biratnagar', province: 'Koshi Province', img: 'photo-1589791933711-d68aae51e609', blurb: 'Industrial city and trade centre of eastern Nepal.' },
    { slug: 'birgunj', name: 'Birgunj', province: 'Madhesh Province', img: 'photo-1781637851987-314fe0a2481c', blurb: 'Gateway city for trade with India.' },
    { slug: 'butwal', name: 'Butwal', province: 'Lumbini Province', img: 'photo-1653104626949-bc7f6413a5b7', blurb: 'Growing hub between the hills and the plains.' }
  ];

  // [slug, name, category, tags, city, area, description, verified, sponsored, image, hours, added]
  var rows = [
    ['thamel-spice-kitchen', 'Thamel Spice Kitchen', 'restaurants', 'nepali, newari, momo, thakali, dinner', 'kathmandu', 'Thamel', 'Newari set meals, thakali khana and momo in a quiet courtyard.', 1, 1, 'photo-1694923450868-b432a8ee52aa', '11:00-22:00', '2026-09-12'],
    ['ason-bhoj-ghar', 'Ason Bhoj Ghar', 'restaurants', 'newari, samay baji, lunch', 'kathmandu', 'Ason', 'Family-run kitchen serving samay baji and seasonal Newari dishes.', 1, 0, 'photo-1534422298391-e4f8c172dddb', '10:00-21:00', '2026-10-02'],
    ['boudha-rooftop-cafe', 'Boudha Rooftop Café', 'restaurants', 'cafe, coffee, breakfast, dal bhat', 'kathmandu', 'Boudha', 'Breakfasts, coffee and dal bhat with a view over the stupa.', 1, 0, 'photo-1784550368264-0228aacbf50d', '07:00-20:00', '2026-08-21'],
    ['himal-thakali-bhanchha', 'Himal Thakali Bhanchha', 'restaurants', 'thakali, dal bhat, dhido', 'kathmandu', 'Baneshwor', 'Thakali khana sets with buckwheat dhido on request.', 0, 0, 'photo-1687068328974-13261a846e58', '11:00-21:30', '2026-11-28'],
    ['lakeside-momo-house', 'Lakeside Momo House', 'restaurants', 'momo, fast food, jhol momo', 'pokhara', 'Lakeside', 'Steamed, fried and jhol momo a few steps from Phewa Lake.', 1, 0, 'photo-1647999019630-dabe1a837693', '10:00-22:00', '2026-11-15'],
    ['patan-courtyard-kitchen', 'Patan Courtyard Kitchen', 'restaurants', 'newari, cafe, tea, snacks', 'lalitpur', 'Mangal Bazaar', 'Newari snacks and tea beside Patan Durbar Square.', 1, 0, 'photo-1738608084602-f9543952188e', '09:00-21:00', '2026-10-20'],
    ['birgunj-sweets-snacks', 'Birgunj Sweets & Snacks', 'restaurants', 'sweets, samosa, chaat, mithai', 'birgunj', 'Adarsha Nagar', 'Fresh sweets, samosa and chaat made every morning.', 0, 0, 'photo-1771694583812-707a421f03e3', '08:00-21:00', '2026-12-01'],
    ['patan-family-dental', 'Patan Family Dental', 'healthcare', 'dentist, dental clinic, teeth cleaning', 'lalitpur', 'Pulchowk', 'General and family dentistry: check-ups, cleaning, fillings and braces.', 1, 1, 'photo-1758691462878-6edc3d3da1be', '09:00-18:00', '2026-09-30'],
    ['summit-physiotherapy', 'Summit Physiotherapy', 'healthcare', 'physiotherapy, rehab, back pain', 'kathmandu', 'Maharajgunj', 'Physiotherapy for sports injuries, back pain and recovery after surgery.', 1, 0, 'photo-1758691463198-dc663b8a64e4', '08:00-19:00', '2026-11-30'],
    ['koshi-care-clinic', 'Koshi Care Clinic', 'healthcare', 'clinic, doctor, general physician, pharmacy', 'biratnagar', 'Main Road', 'General physician consultations with an in-house pharmacy.', 1, 0, 'photo-1638202993928-7267aad84c31', '08:00-20:00', '2026-10-11'],
    ['pokhara-eye-centre', 'Pokhara Eye Centre', 'healthcare', 'eye clinic, optician, glasses', 'pokhara', 'Mahendrapul', 'Eye tests, glasses and contact lenses.', 0, 0, 'photo-1612349317150-e413f6a5b16d', '10:00-18:00', '2026-11-05'],
    ['butwal-child-clinic', 'Butwal Child Clinic', 'healthcare', 'pediatrician, doctor, clinic, vaccination', 'butwal', 'Traffic Chowk', 'Consultations and vaccinations for babies and children.', 1, 0, 'photo-1758691463582-11aea602cd4a', '09:00-17:00', '2026-09-18'],
    ['bagmati-learning-centre', 'Bagmati Learning Centre', 'education', 'tuition, see preparation, coaching', 'kathmandu', 'New Baneshwor', 'Tuition for grades 8 to 12 and SEE preparation classes.', 1, 1, 'photo-1509062522246-3755977927d7', '06:00-19:00', '2026-08-30'],
    ['lalitpur-language-institute', 'Lalitpur Language Institute', 'education', 'language, ielts, japanese, korean', 'lalitpur', 'Jawalakhel', 'IELTS, Japanese and Korean language courses.', 1, 0, 'photo-1580582932707-520aed937b7b', '07:00-19:00', '2026-10-08'],
    ['chitwan-computer-academy', 'Chitwan Computer Academy', 'education', 'computer course, training, accounting', 'bharatpur', 'Narayangarh', 'Basic computer, accounting software and design courses.', 0, 0, 'photo-1635424239131-32dc44986b56', '07:00-18:00', '2026-11-22'],
    ['little-stars-montessori', 'Little Stars Montessori', 'education', 'montessori, preschool, school', 'bhaktapur', 'Suryabinayak', 'Montessori preschool for children aged 2 to 5.', 1, 0, 'photo-1577896851231-70ef18881754', '09:00-15:00', '2026-09-04'],
    ['lakeside-bike-rentals', 'Lakeside Bike Rentals', 'automotive', 'bike rental, scooter, motorcycle', 'pokhara', 'Lakeside', 'Scooter and motorcycle rentals by the day or week.', 0, 1, 'photo-1645445522156-9ac06bc7a767', '08:00-19:00', '2026-10-25'],
    ['ring-road-auto-works', 'Ring Road Auto Works', 'automotive', 'car repair, servicing, garage, mechanic', 'kathmandu', 'Kalanki', 'Car servicing, engine repair and wheel alignment.', 1, 0, 'photo-1615906655593-ad0386982a0f', '08:00-18:00', '2026-09-09'],
    ['terai-tyre-centre', 'Terai Tyre Centre', 'automotive', 'tyres, wheel alignment, garage', 'birgunj', 'Ghantaghar', 'Tyres for cars, bikes and trucks, fitted while you wait.', 1, 0, 'photo-1625047509248-ec889cbff17f', '08:00-19:00', '2026-11-10'],
    ['valley-homes-realty', 'Valley Homes Realty', 'real-estate', 'apartments, house, land, rent, flat', 'lalitpur', 'Sanepa', 'Apartments and houses for rent and sale across the valley.', 1, 0, 'photo-1784853879843-f3c5aacf2569', '10:00-18:00', '2026-10-14'],
    ['pokhara-land-property', 'Pokhara Land & Property', 'real-estate', 'land, plots, house', 'pokhara', 'Chipledhunga', 'Land plots and family homes in and around Pokhara.', 0, 0, 'photo-1479839672679-a46483c0e7c8', '10:00-17:00', '2026-11-19'],
    ['eastern-heights-apartments', 'Eastern Heights Apartments', 'real-estate', 'apartments, flat, rent', 'biratnagar', 'Rani', 'Furnished and unfurnished flats for rent.', 1, 0, 'photo-1545324418-cc1a3fa10c00', '09:00-18:00', '2026-09-27'],
    ['lumbini-guest-inn', 'Lumbini Guest Inn', 'hotels', 'hotel, guest house, lodge', 'butwal', 'Traffic Chowk', 'Clean rooms with breakfast, close to the bus park.', 0, 0, 'photo-1611892440504-42a792e24d32', '00:00-24:00', '2026-12-02'],
    ['phewa-view-hotel', 'Phewa View Hotel', 'hotels', 'hotel, lake view, rooftop', 'pokhara', 'Lakeside', 'Lake-view rooms with a rooftop restaurant.', 1, 1, 'photo-1618773928121-c32242e63f39', '00:00-24:00', '2026-09-14'],
    ['thamel-heritage-hostel', 'Thamel Heritage Hostel', 'hotels', 'hostel, backpacker, dorm', 'kathmandu', 'Thamel', 'Dorms and private rooms for travellers on a budget.', 1, 0, 'photo-1631049307264-da0ec9d70304', '00:00-24:00', '2026-10-30'],
    ['bhaktapur-courtyard-stay', 'Bhaktapur Courtyard Stay', 'hotels', 'homestay, heritage, guest house', 'bhaktapur', 'Taumadhi', 'Rooms in a restored Newari house near Nyatapola.', 1, 0, 'photo-1782890790046-2aefb0b503cb', '00:00-24:00', '2026-11-08'],
    ['annapurna-paragliding', 'Annapurna Paragliding', 'travel', 'paragliding, adventure, sarangkot', 'pokhara', 'Lakeside', 'Tandem paragliding flights from Sarangkot with certified pilots.', 1, 1, 'photo-1610997686651-98492fd08108', '07:00-18:00', '2026-09-01'],
    ['valley-tours-travels', 'Valley Tours & Travels', 'travel', 'tour, ticketing, trekking, flights, bus ticket', 'kathmandu', 'Thamel', 'Domestic flights, bus tickets and trekking permits.', 1, 0, 'photo-1706188370039-e0cf9bd6ea16', '09:00-19:00', '2026-10-12'],
    ['chitwan-jungle-tours', 'Chitwan Jungle Tours', 'travel', 'jungle safari, tour, canoe', 'bharatpur', 'Bharatpur Chowk', 'Jeep safaris and canoe trips in Chitwan.', 0, 0, 'photo-1636513988093-126e51dee32d', '06:00-18:00', '2026-11-20'],
    ['gauri-hardware-paints', 'Gauri Hardware & Paints', 'home-services', 'hardware, paint, tools, plumbing', 'birgunj', 'Adarsha Nagar', 'Paint, plumbing fittings, tools and building hardware.', 1, 0, 'photo-1660330589693-99889d60181e', '08:00-20:00', '2026-12-03'],
    ['quick-fix-electricians', 'Quick Fix Electricians', 'home-services', 'electrician, wiring, inverter, repair', 'kathmandu', 'Koteshwor', 'House wiring, inverter installation and same-day repairs.', 1, 0, 'photo-1621905251189-08b45d6a269e', '07:00-20:00', '2026-11-26'],
    ['valley-plumbing-services', 'Valley Plumbing Services', 'home-services', 'plumber, water tank, pipes', 'lalitpur', 'Kupondole', 'Pipe repairs, water tanks and bathroom fittings.', 0, 0, 'photo-1758101755915-462eddc23f57', '07:00-19:00', '2026-10-17'],
    ['shrestha-associates', 'Shrestha & Associates', 'professional', 'chartered accountant, tax, audit, ca', 'kathmandu', 'Putalisadak', 'Tax filing, audit and company registration support.', 1, 0, 'photo-1497366811353-6870744d04b2', '10:00-17:00', '2026-09-21'],
    ['nepal-legal-desk', 'Nepal Legal Desk', 'professional', 'lawyer, legal advice, advocate', 'kathmandu', 'Anamnagar', 'Legal advice on property, family and business matters.', 1, 0, 'photo-1768836180167-6d4a25c421b2', '10:00-17:00', '2026-10-05'],
    ['pokhara-print-design', 'Pokhara Print & Design', 'professional', 'printing, design, flex, visiting card', 'pokhara', 'Newroad', 'Visiting cards, flex banners and design work.', 0, 0, 'photo-1559136555-9303baea8ebd', '09:00-19:00', '2026-11-12'],
    ['koshi-mobile-repair', 'Koshi Mobile Repair', 'it', 'mobile repair, phone, screen replacement', 'biratnagar', 'Main Road', 'Screen, battery and charging-port repairs for most phones.', 0, 0, 'photo-1550041473-d296a3a8a18a', '09:00-20:00', '2026-11-29'],
    ['newroad-laptop-care', 'New Road Laptop Care', 'it', 'laptop repair, computer, data recovery', 'kathmandu', 'New Road', 'Laptop repairs, upgrades and data recovery.', 1, 0, 'photo-1788025487883-c59e1f8edcaa', '10:00-19:00', '2026-10-22'],
    ['himalayan-web-solutions', 'Himalayan Web Solutions', 'it', 'website, software, it company, app development', 'lalitpur', 'Jhamsikhel', 'Websites, mobile apps and IT support for small businesses.', 1, 0, 'photo-1515378791036-0648a3ef77b2', '10:00-18:00', '2026-09-06'],
    ['glow-beauty-parlour', 'Glow Beauty Parlour', 'beauty', 'beauty parlour, bridal makeup, facial, salon', 'kathmandu', 'Baneshwor', 'Haircuts, facials and bridal makeup.', 1, 0, 'photo-1634449571010-02389ed0f9b0', '09:00-19:00', '2026-11-17'],
    ['lakeside-spa', 'Lakeside Spa & Wellness', 'beauty', 'spa, massage, wellness', 'pokhara', 'Lakeside', 'Massage and spa treatments to recover after a trek.', 1, 0, 'photo-1616394584738-fc6e612e71b9', '10:00-21:00', '2026-10-09'],
    ['urban-cuts-barbershop', 'Urban Cuts Barbershop', 'beauty', 'barber, haircut, salon', 'lalitpur', 'Pulchowk', 'Men’s haircuts, beard trims and styling.', 0, 0, 'photo-1633681926022-84c23e8cb2d6', '09:00-20:00', '2026-12-04'],
    ['sajha-savings-cooperative', 'Sajha Savings Cooperative', 'finance', 'cooperative, savings, loan', 'bhaktapur', 'Kamalbinayak', 'Savings accounts and small loans for members.', 1, 0, 'photo-1556761175-4b46a572b786', '10:00-16:00', '2026-09-25'],
    ['easy-remit-centre', 'Easy Remit Centre', 'finance', 'remittance, money transfer', 'birgunj', 'Ghantaghar', 'Receive money transfers sent from abroad.', 1, 0, 'photo-1497366754035-f200968a6e72', '09:00-18:00', '2026-11-03'],
    ['newa-craft-house', 'Newa Craft House', 'shopping', 'handicraft, pottery, souvenirs, gifts', 'bhaktapur', 'Taumadhi', 'Handmade pottery, wood carvings and gifts.', 1, 0, 'photo-1546006200-f8c574598b28', '09:00-19:00', '2026-11-24'],
    ['asan-textiles', 'Asan Textiles', 'shopping', 'fabric, clothing, dhaka, kurta', 'kathmandu', 'Asan', 'Fabric, dhaka cloth and ready-made kurta.', 0, 0, 'photo-1781637851987-314fe0a2481c', '10:00-19:00', '2026-10-28'],
    ['bharatpur-fresh-mart', 'Bharatpur Fresh Mart', 'shopping', 'grocery, supermarket, vegetables', 'bharatpur', 'Chaubiskothi', 'Groceries, fresh vegetables and household goods.', 1, 0, 'photo-1765784607115-022fa2ab6648', '07:00-21:00', '2026-11-14'],
    ['valley-city-hospital', 'Valley City Hospital', 'healthcare', 'hospital, emergency, icu, accident', 'kathmandu', 'Maharajgunj', 'General hospital with a 24-hour emergency ward, ICU and ambulance bay.', 1, 0, 'photo-1758691462878-6edc3d3da1be', '00:00-24:00', '2026-11-30'],
    ['koshi-city-hospital', 'Koshi City Hospital', 'healthcare', 'hospital, emergency, maternity', 'biratnagar', 'Traffic Chowk', 'Hospital with emergency care, maternity and surgery.', 1, 0, 'photo-1638202993928-7267aad84c31', '00:00-24:00', '2026-11-18'],
    ['pokhara-ambulance-service', 'Pokhara Ambulance Service', 'healthcare', 'ambulance, emergency, patient transport', 'pokhara', 'Nayabazar', 'Ambulances with oxygen, for emergencies and hospital transfers.', 1, 0, 'photo-1758691463582-11aea602cd4a', '00:00-24:00', '2026-12-01'],
    ['valley-ambulance-network', 'Valley Ambulance Network', 'healthcare', 'ambulance, emergency, oxygen', 'lalitpur', 'Satdobato', 'Ambulances across the valley, with trained staff on board.', 0, 0, 'photo-1758691463198-dc663b8a64e4', '00:00-24:00', '2026-12-04'],
    ['patan-24-hour-pharmacy', 'Patan 24-Hour Pharmacy', 'healthcare', 'pharmacy, medicine, chemist, 24 hour', 'lalitpur', 'Pulchowk', 'Medicines and first-aid supplies, open day and night.', 1, 0, 'photo-1638202993928-7267aad84c31', '00:00-24:00', '2026-11-22'],
    ['kalanki-towing-service', 'Kalanki Towing & Roadside Help', 'automotive', 'towing, breakdown, recovery, puncture', 'kathmandu', 'Kalanki', 'Towing, jump starts and puncture help on the road, day and night.', 1, 0, 'photo-1615906655593-ad0386982a0f', '00:00-24:00', '2026-11-27']
  ];

  // Sub-category of each business (second level under its category).
  var SUB = {
    'thamel-spice-kitchen': 'nepali-newari',
    'ason-bhoj-ghar': 'nepali-newari',
    'boudha-rooftop-cafe': 'cafes',
    'himal-thakali-bhanchha': 'thakali',
    'lakeside-momo-house': 'momo-fast-food',
    'patan-courtyard-kitchen': 'cafes',
    'birgunj-sweets-snacks': 'sweets',
    'patan-family-dental': 'dental',
    'summit-physiotherapy': 'physiotherapy',
    'koshi-care-clinic': 'clinics',
    'pokhara-eye-centre': 'eye-care',
    'butwal-child-clinic': 'children',
    'bagmati-learning-centre': 'tuition',
    'lalitpur-language-institute': 'language',
    'chitwan-computer-academy': 'computer',
    'little-stars-montessori': 'preschools',
    'lakeside-bike-rentals': 'rentals',
    'ring-road-auto-works': 'garages',
    'terai-tyre-centre': 'tyres',
    'valley-homes-realty': 'agents',
    'pokhara-land-property': 'land',
    'eastern-heights-apartments': 'apartments',
    'lumbini-guest-inn': 'guest-houses',
    'phewa-view-hotel': 'hotels',
    'thamel-heritage-hostel': 'hostels',
    'bhaktapur-courtyard-stay': 'homestays',
    'annapurna-paragliding': 'adventure',
    'valley-tours-travels': 'ticketing',
    'chitwan-jungle-tours': 'safari',
    'gauri-hardware-paints': 'hardware',
    'quick-fix-electricians': 'electricians',
    'valley-plumbing-services': 'plumbers',
    'shrestha-associates': 'accountants',
    'nepal-legal-desk': 'lawyers',
    'pokhara-print-design': 'printing',
    'koshi-mobile-repair': 'mobile-repair',
    'newroad-laptop-care': 'computer-repair',
    'himalayan-web-solutions': 'software',
    'glow-beauty-parlour': 'parlours',
    'lakeside-spa': 'spas',
    'urban-cuts-barbershop': 'barbers',
    'sajha-savings-cooperative': 'cooperatives',
    'easy-remit-centre': 'remittance',
    'newa-craft-house': 'handicrafts',
    'asan-textiles': 'clothing',
    'bharatpur-fresh-mart': 'grocery',
    'valley-city-hospital': 'hospitals',
    'koshi-city-hospital': 'hospitals',
    'pokhara-ambulance-service': 'ambulance',
    'valley-ambulance-network': 'ambulance',
    'patan-24-hour-pharmacy': 'pharmacies',
    'kalanki-towing-service': 'towing'
  };

  // Businesses that offer an emergency service, with what they offer.
  var EMERGENCY = {
    'valley-city-hospital': 'Emergency ward, 24 hours',
    'koshi-city-hospital': 'Emergency ward, 24 hours',
    'pokhara-ambulance-service': 'Ambulance, 24 hours',
    'valley-ambulance-network': 'Ambulance, 24 hours',
    'patan-24-hour-pharmacy': 'Open 24 hours',
    'kalanki-towing-service': 'Towing, 24 hours',
    'quick-fix-electricians': 'Emergency call-outs',
    'valley-plumbing-services': 'Emergency call-outs'
  };

  AP.businesses = rows.map(function (r, i) {
    var h = r[10].split('-');
    return {
      id: r[0], name: r[1], category: r[2], sub: SUB[r[0]] || '', emergency: EMERGENCY[r[0]] || '',
      tags: r[3].split(',').map(function (t) { return t.trim(); }),
      city: r[4], area: r[5], desc: r[6],
      verified: !!r[7], sponsored: !!r[8], img: r[9],
      opens: h[0], closes: h[1], added: r[11],
      phone: '98XXXXXXXX', whatsapp: '98XXXXXXXX', website: '',
      order: i
    };
  });

  AP.guides = [
    { slug: 'choose-electrician-kathmandu', title: 'How to choose a reliable electrician in Kathmandu', tag: 'Kathmandu', img: 'photo-1758101755915-462eddc23f57', date: '2026-11-20', excerpt: 'What to ask before you hire, what a fair visit looks like, and the warning signs to watch for.',
      body: ['Power cuts are rarer than they used to be, but wiring in older houses still gives trouble. A good electrician saves you money over years, not just on the day.', 'Ask for the price of the visit before anyone arrives, and ask whether parts are included. A careful electrician will look at the whole circuit, not only the switch that failed.', 'Check that the person carries a tester and explains what they found. If the answer is always "replace everything", get a second opinion.', 'On AskPasa, look for the Verified badge: it means our team has checked the business name, address and phone number.'] },
    { slug: 'pokhara-lakeside-essentials', title: 'Lakeside essentials: pharmacies, ATMs and repair shops', tag: 'Pokhara', img: 'photo-1771692573327-a354fb9607dd', date: '2026-11-08', excerpt: 'The practical places you need when you are staying near Phewa Lake for more than a few days.',
      body: ['Lakeside is built for visitors, so most of what you need is within a short walk. The trick is knowing what opens early and what stays open late.', 'Pharmacies cluster along the main road. Bike rentals and repair shops sit closer to the north end, near the paragliding landing site.', 'If your phone or laptop needs fixing, ask for a written estimate first. Search AskPasa for "repair" with Pokhara selected to compare options.'] },
    { slug: 'business-profile-checklist', title: 'Five things every business profile should include', tag: 'For owners', img: 'photo-1768836180167-6d4a25c421b2', date: '2026-10-30', excerpt: 'Small details that help customers choose you, and help our team verify you faster.',
      body: ['1. Your exact name as it appears on your signboard or registration.', '2. A pin on the map. Customers use directions more than any other button.', '3. Opening hours that you keep up to date, including holidays.', '4. At least three clear photos: the entrance, the inside, and what you sell or do.', '5. A phone number that someone answers. Verification starts with a call to that number.'] },
    { slug: 'newari-food-patan', title: 'Where to eat Newari food around Patan', tag: 'Lalitpur', img: 'photo-1784550368264-0228aacbf50d', date: '2026-10-12', excerpt: 'From samay baji sets to yomari in season, a short guide to eating well near the Durbar Square.',
      body: ['Patan has some of the valley’s best Newari kitchens, many of them family-run for generations.', 'Order a samay baji set to try a little of everything: beaten rice, spiced meat, black soybeans and pickles.', 'Search AskPasa for "newari" with Lalitpur selected to see verified places nearby.'] }
  ];
})();
