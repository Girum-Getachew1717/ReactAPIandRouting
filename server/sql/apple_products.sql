CREATE DATABASE IF NOT EXISTS apple;
USE apple;

CREATE TABLE IF NOT EXISTS Products (
  product_id INT AUTO_INCREMENT PRIMARY KEY,
  product_url VARCHAR(255) NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  product_img TEXT,
  Starting_price VARCHAR(100),
  Price_range VARCHAR(100),
  product_brief_description TEXT,
  product_description TEXT
);

INSERT INTO Products
  (product_url, product_name, product_img, Starting_price, Price_range, product_brief_description, product_description)
VALUES
  (
    'iphone-16-pro',
    'iPhone 16 Pro',
    'https://www.apple.com/v/iphone/home/bw/images/overview/select/iphone_16pro__erw9al38h0ya_large_2x.png',
    'From $999',
    '$999 - $1499',
    'The ultimate iPhone.',
    'iPhone 16 Pro. Built for Apple Intelligence. Featuring a Camera Control button, A18 Pro chip, and a stunning titanium design.'
  ),
  (
    'iphone-16',
    'iPhone 16',
    'https://www.apple.com/v/iphone/home/bw/images/overview/select/iphone_16__c5bvbgca9m82_large_2x.png',
    'From $799',
    '$799 - $1099',
    'A total powerhouse.',
    'iPhone 16. Built for Apple Intelligence. A18 chip, Camera Control, and a brilliant Super Retina XDR display.'
  ),
  (
    'iphone-15',
    'iPhone 15',
    'https://www.apple.com/v/iphone/home/bw/images/overview/select/iphone_15__buuf5y5bxwia_large_2x.png',
    'From $699',
    '$699 - $899',
    'As amazing as ever.',
    'iPhone 15. Dynamic Island, a 48MP Main camera, and USB-C — all in a colorful durable design.'
  ),
  (
    'iphone-14',
    'iPhone 14',
    'https://www.apple.com/v/iphone/home/bw/images/overview/select/iphone_14__cjgvgyn9cquu_large_2x.png',
    'From $599',
    '$599 - $799',
    'Wonderfull.',
    'iPhone 14. A bright, beautiful display. Crash Detection. And a two-day battery life.'
  ),
  (
    'iphone-se',
    'iPhone SE',
    'https://www.apple.com/v/iphone/home/bw/images/overview/select/iphone_se__er4hyxk0wauq_large_2x.png',
    'From $429',
    '$429 - $579',
    'Serious power. Serious value.',
    'iPhone SE. A powerful chip in an iconic design. Home button and Touch ID. Great camera and battery life.'
  );
