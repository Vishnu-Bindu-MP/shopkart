INSERT INTO products (name, description, price, stock, category) VALUES
  ('Cotton Kurti', 'Soft blue cotton kurti', 399, 25, 'Clothing'),
  ('Printed Saree', 'Soft printed saree with blouse piece', 899, 20, 'Clothing'),
  ('Denim Jacket', 'Classic mid-wash denim jacket', 1299, 12, 'Clothing'),
  ('Linen Shirt', 'Breathable linen shirt, regular fit', 749, 30, 'Clothing'),
  ('Palazzo Pants', 'Relaxed cotton palazzo pants', 449, 35, 'Clothing'),
  ('Kids Hoodie', 'Warm fleece hoodie for kids', 599, 25, 'Clothing'),
  ('Leather Wallet', 'Slim two-fold wallet', 349, 40, 'Accessories'),
  ('Canvas Tote Bag', 'Sturdy everyday tote bag', 299, 50, 'Accessories'),
  ('Silver Jhumkas', 'Lightweight oxidised jhumkas', 249, 60, 'Accessories'),
  ('Sunglasses', 'UV-protected round sunglasses', 499, 28, 'Accessories'),
  ('Analog Watch', 'Classic analog wristwatch', 1199, 15, 'Accessories'),
  ('Silk Scarf', 'Soft printed scarf', 279, 45, 'Accessories'),
  ('Steel Bottle', '1 litre insulated bottle', 549, 40, 'Home & Kitchen'),
  ('Mug', 'Everyday ceramic mug', 199, 5, 'Home & Kitchen'),
  ('Ceramic Mug Set', 'Set of 4 ceramic mugs', 399, 30, 'Home & Kitchen'),
  ('Cotton Bedsheet', 'Double bedsheet with 2 pillow covers', 899, 18, 'Home & Kitchen'),
  ('Wall Clock', 'Silent round wall clock', 649, 22, 'Home & Kitchen'),
  ('Non-stick Pan', '24 cm non-stick frying pan', 799, 26, 'Home & Kitchen'),
  ('Storage Jars', 'Set of 3 airtight jars', 459, 38, 'Home & Kitchen'),
  ('Phone Cover', 'Black silicone cover', 149.50, 100, 'Gadgets'),
  ('Bluetooth Earbuds', 'Wireless earbuds with charging case', 1299, 24, 'Gadgets'),
  ('Power Bank', '10000 mAh fast-charging power bank', 999, 32, 'Gadgets'),
  ('LED Desk Lamp', 'Dimmable LED lamp with USB port', 699, 20, 'Gadgets'),
  ('Smart Band', 'Fitness band with heart-rate sensor', 1499, 16, 'Gadgets'),
  ('USB Cable', '1 metre braided charging cable', 199, 80, 'Gadgets');

INSERT INTO promo_codes
  (code, discount_type, discount_value, min_order_amount, valid_from, valid_to, max_uses)
VALUES
  ('SAVE10',  'percentage', 10,  500,  NOW() - INTERVAL '1 day', NOW() + INTERVAL '365 days', 100),
  ('FLAT100', 'fixed',      100, NULL, NULL, NULL, NULL);