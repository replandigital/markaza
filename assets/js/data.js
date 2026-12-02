/* Markaza demo store. Prices in EGP (Egyptian market, Dec 2026). Photos: Unsplash. Brand names are text only. */
window.MK = {
  freeShipOver: 499, ship: 45, codFee: 15,
  govs: ['Cairo', 'Giza', 'Alexandria', 'Qalyubia', 'Sharqia', 'Dakahlia', 'Gharbia', 'Monufia', 'Beheira', 'Kafr El Sheikh', 'Damietta', 'Port Said', 'Ismailia', 'Suez', 'Faiyum', 'Beni Suef', 'Minya', 'Asyut', 'Sohag', 'Qena', 'Luxor', 'Aswan', 'Red Sea', 'South Sinai', 'Matrouh'],
  cats: [
    ['mobiles', 'Mobiles & Tablets', '1695048133142-1a20484d2569'], ['laptops', 'Laptops & Computers', '1517336714731-489689fd1ca8'], ['audio', 'Headphones & Audio', '1505740420928-5e560c06d30e'],
    ['wear', 'Smartwatches', '1546868871-7041f2a55e12'], ['gaming', 'Gaming', '1606813907291-d86efa9b94db'], ['tv', 'TVs', '1593359677879-a4bb92f829d1'],
    ['home', 'Home & Kitchen', '1774074645537-f72f70d40d12'], ['acc', 'Accessories', '1609091839311-d5365f9ff1c5'],
  ],
  brands: ['Apple', 'Samsung', 'Xiaomi', 'OPPO', 'Sony', 'Lenovo', 'JBL', 'Anker', 'Tefal', 'Nespresso'],
  /* id, cat, brand, name, price, old, img, rating, reviews, flags(deal|best|express), specs */
  items: [
    ['ip16pm', 'mobiles', 'Apple', 'Apple iPhone 16 Pro Max 256GB · Desert Titanium', 79999, 86999, '1695048133142-1a20484d2569', 4.8, 2140, 'deal best express', ['6.9" Super Retina XDR, 120Hz', 'A18 Pro chip', '48MP Fusion + 5× Telephoto', 'Up to 33h video playback']],
    ['ip16', 'mobiles', 'Apple', 'Apple iPhone 16 128GB · Ultramarine', 46999, 49999, '1592750475338-74b7b21085ab', 4.7, 1580, 'best express', ['6.1" OLED', 'A18 chip', '48MP Fusion camera', 'Camera Control button']],
    ['s25u', 'mobiles', 'Samsung', 'Samsung Galaxy S25 Ultra 256GB 12GB RAM · Titanium Black', 62999, 71999, '1610945265064-0e34e5519bbf', 4.8, 1320, 'deal best express', ['6.9" QHD+ AMOLED 120Hz', 'Snapdragon 8 Elite for Galaxy', '200MP main camera', 'Built-in S Pen']],
    ['a56', 'mobiles', 'Samsung', 'Samsung Galaxy A56 5G 256GB 8GB RAM · Awesome Graphite', 19999, 22499, '1598327105666-5b89351aff97', 4.6, 2860, 'best express', ['6.7" Super AMOLED 120Hz', 'Exynos 1580', '50MP OIS camera', '5000mAh, 45W charging']],
    ['a16', 'mobiles', 'Samsung', 'Samsung Galaxy A16 128GB 6GB RAM · Black', 8499, 9299, '1585060544812-6b45742d762f', 4.4, 3410, 'express', ['6.7" Super AMOLED', '50MP triple camera', '5000mAh battery', '6 years of updates']],
    ['rn14', 'mobiles', 'Xiaomi', 'Xiaomi Redmi Note 14 Pro 256GB 8GB RAM · Midnight Black', 15999, 17999, '1511707171634-5f897ff02aa9', 4.6, 1960, 'deal express', ['6.67" 1.5K AMOLED 120Hz', '200MP OIS camera', 'IP68', '5500mAh, 45W']],
    ['reno13', 'mobiles', 'OPPO', 'OPPO Reno13 F 256GB 8GB RAM · Graphite Grey', 13999, 15499, '1592899677977-9c10ca588bbd', 4.5, 740, '', ['6.67" AMOLED 120Hz', '50MP camera', 'IP69 water resistance', '5800mAh battery']],
    ['app2', 'audio', 'Apple', 'Apple AirPods Pro 2 with MagSafe Case (USB-C)', 11499, 13999, '1600294037681-c80b4cb5b434', 4.8, 4120, 'deal best express', ['Active Noise Cancellation', 'Adaptive Audio', 'Up to 6h listening (ANC)', 'USB-C MagSafe case']],
    ['buds3', 'audio', 'Samsung', 'Samsung Galaxy Buds3 Pro · Silver', 9999, 11999, '1590658268037-6bf12165a8df', 4.5, 860, '', ['Intelligent ANC', '2-way speakers', 'IP57', 'Up to 30h with case']],
    ['xm5', 'audio', 'Sony', 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones · Black', 15999, 18499, '1505740420928-5e560c06d30e', 4.8, 1270, 'best', ['Industry-leading ANC', '30h battery', '3-min charge = 3h', 'Multipoint Bluetooth']],
    ['flip6', 'audio', 'JBL', 'JBL Flip 6 Portable Bluetooth Speaker · Blue', 5499, 6499, '1608043152269-423dbba4e7e1', 4.7, 2310, 'deal express', ['IP67 waterproof', '12h playtime', 'PartyBoost', 'Racetrack woofer']],
    ['aw10', 'wear', 'Apple', 'Apple Watch Series 10 GPS 46mm · Jet Black Aluminium', 21999, 24999, '1546868871-7041f2a55e12', 4.7, 690, 'express', ['Largest, thinnest display', 'Sleep apnea notifications', 'Fast charging', 'Water resistant 50m']],
    ['gw7', 'wear', 'Samsung', 'Samsung Galaxy Watch7 44mm · Green', 11999, 14999, '1579586337278-3befd40fd17a', 4.5, 520, 'deal', ['Super AMOLED', 'BioActive sensor', 'Energy Score', 'Dual-frequency GPS']],
    ['ps5', 'gaming', 'Sony', 'Sony PlayStation 5 Slim Console 1TB · Disc Edition', 29999, 32999, '1606813907291-d86efa9b94db', 4.9, 3150, 'best express', ['1TB SSD', '4K up to 120fps', 'DualSense controller', 'Ray tracing']],
    ['mba', 'laptops', 'Apple', 'Apple MacBook Air 13" M3 chip 16GB RAM 256GB SSD · Midnight', 59999, 64999, '1517336714731-489689fd1ca8', 4.9, 880, 'best', ['13.6" Liquid Retina', 'Apple M3, 8-core CPU', '16GB unified memory', 'Up to 18h battery']],
    ['ideapad', 'laptops', 'Lenovo', 'Lenovo IdeaPad Slim 3 15" Core i5-12450H 16GB 512GB SSD', 27999, 31999, '1496181133206-80ce9b88a853', 4.5, 610, 'deal', ['15.6" FHD IPS', 'Intel Core i5-12450H', '16GB DDR5', '512GB NVMe SSD']],
    ['tv55', 'tv', 'Samsung', 'Samsung 55" Crystal UHD 4K Smart TV DU7000', 21999, 25999, '1593359677879-a4bb92f829d1', 4.6, 970, 'best', ['55" 4K UHD', 'Crystal Processor 4K', 'Tizen Smart TV', 'HDR10+']],
    ['easyfry', 'home', 'Tefal', 'Tefal Easy Fry Classic Air Fryer 4.2L 1500W', 3999, 4999, '1774074645537-f72f70d40d12', 4.6, 2540, 'best express', ['4.2L capacity', '8 presets', 'Up to 200°C', 'Dishwasher-safe basket']],
    ['essenza', 'home', 'Nespresso', 'Nespresso Essenza Mini Coffee Machine · Black', 4499, 5999, '1620052087085-066a45b94877', 4.5, 1180, 'deal', ['19-bar pressure', '0.6L water tank', 'Heats up in 25s', 'Compact design']],
    ['anker', 'acc', 'Anker', 'Anker PowerCore 20000mAh 22.5W Power Bank', 1499, 1899, '1609091839311-d5365f9ff1c5', 4.7, 5320, 'express', ['20000mAh', '22.5W fast charging', 'USB-C in/out', 'Charges 2 devices']],
  ],
};
