import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.SUPABASE_SERVICE_ROLE_KEY || ''
);

async function seed() {
  try {
    console.log('Starting database seed...');

    // Categories
    const categories = [
      {
        name: 'Phones',
        description: 'Smartphones and mobile phones',
        slug: 'phones',
      },
      {
        name: 'Laptops',
        description: 'Laptops and notebooks',
        slug: 'laptops',
      },
      {
        name: 'Tablets',
        description: 'Tablets and iPad devices',
        slug: 'tablets',
      },
      {
        name: 'Gaming',
        description: 'Gaming consoles and accessories',
        slug: 'gaming',
      },
      {
        name: 'Smartwatches',
        description: 'Smartwatches and wearables',
        slug: 'smartwatches',
      },
      {
        name: 'Headphones',
        description: 'Headphones and earbuds',
        slug: 'headphones',
      },
      {
        name: 'TVs',
        description: 'Televisions',
        slug: 'tvs',
      },
      {
        name: 'Speakers',
        description: 'Bluetooth and smart speakers',
        slug: 'speakers',
      },
      {
        name: 'Accessories',
        description: 'Electronics accessories',
        slug: 'accessories',
      },
      {
        name: 'Networking',
        description: 'Networking equipment',
        slug: 'networking',
      },
    ];

    console.log('Inserting categories...');
    const { data: categoryData, error: categoryError } = await supabase
      .from('categories')
      .insert(categories)
      .select();

    if (categoryError) throw categoryError;

    const categoryMap = (categoryData || []).reduce(
      (acc, cat) => {
        acc[cat.slug] = cat.id;
        return acc;
      },
      {} as Record<string, string>
    );

    // Product definitions
    const productDefinitions = [
      // Phones
      {
        name: 'iPhone 15 Pro Max',
        description: 'Latest Apple flagship with 6.7" display, A17 Pro chip, and advanced camera system.',
        category: 'phones',
        brand: 'Apple',
        price: 1199.99,
        discount_percentage: 5,
        stock_quantity: 45,
        specifications: {
          display: '6.7" Super Retina XDR',
          processor: 'Apple A17 Pro',
          storage: '256GB',
          ram: '8GB',
          battery: '4685mAh',
        },
      },
      {
        name: 'Samsung Galaxy S24 Ultra',
        description: 'Premium Android phone with titanium design and exceptional camera capabilities.',
        category: 'phones',
        brand: 'Samsung',
        price: 1299.99,
        discount_percentage: 0,
        stock_quantity: 38,
        specifications: {
          display: '6.8" Dynamic AMOLED',
          processor: 'Snapdragon 8 Gen 3',
          storage: '256GB',
          ram: '12GB',
          battery: '5000mAh',
        },
      },
      {
        name: 'Google Pixel 8 Pro',
        description: 'Google\'s flagship with Tensor G3 and incredible computational photography.',
        category: 'phones',
        brand: 'Google',
        price: 999.99,
        discount_percentage: 10,
        stock_quantity: 52,
        specifications: {
          display: '6.7" OLED',
          processor: 'Tensor G3',
          storage: '256GB',
          ram: '12GB',
          battery: '5050mAh',
        },
      },
      {
        name: 'OnePlus 12',
        description: 'Fast and smooth performance with 120Hz display and rapid charging.',
        category: 'phones',
        brand: 'OnePlus',
        price: 799.99,
        discount_percentage: 15,
        stock_quantity: 60,
        specifications: {
          display: '6.7" Fluid AMOLED',
          processor: 'Snapdragon 8 Gen 3 Leading',
          storage: '256GB',
          ram: '12GB',
          battery: '5400mAh',
        },
      },

      // Laptops
      {
        name: 'MacBook Pro 16" M3 Max',
        description: 'Professional-grade laptop with M3 Max chip, perfect for creators.',
        category: 'laptops',
        brand: 'Apple',
        price: 3499.99,
        discount_percentage: 0,
        stock_quantity: 25,
        specifications: {
          display: '16" Liquid Retina XDR',
          processor: 'Apple M3 Max',
          storage: '512GB SSD',
          ram: '36GB',
          gpu: '18-core GPU',
        },
      },
      {
        name: 'Dell XPS 17',
        description: 'Stunning InfinityEdge display with powerful RTX graphics.',
        category: 'laptops',
        brand: 'Dell',
        price: 2799.99,
        discount_percentage: 8,
        stock_quantity: 30,
        specifications: {
          display: '17" UHD+ OLED',
          processor: 'Intel Core i9-13900HX',
          storage: '1TB SSD',
          ram: '32GB',
          gpu: 'RTX 4090',
        },
      },
      {
        name: 'ThinkPad X1 Extreme',
        description: 'Business powerhouse with security features and durability.',
        category: 'laptops',
        brand: 'Lenovo',
        price: 2199.99,
        discount_percentage: 12,
        stock_quantity: 35,
        specifications: {
          display: '16" IPS',
          processor: 'Intel Core i9',
          storage: '1TB SSD',
          ram: '32GB',
          gpu: 'RTX 4060',
        },
      },
      {
        name: 'ASUS ROG Zephyrus G16',
        description: 'Gaming laptop with RTX 4090 and 240Hz display.',
        category: 'laptops',
        brand: 'ASUS',
        price: 3299.99,
        discount_percentage: 5,
        stock_quantity: 28,
        specifications: {
          display: '16" 240Hz OLED',
          processor: 'Intel Core i9-13980HX',
          storage: '1TB SSD',
          ram: '32GB',
          gpu: 'RTX 4090',
        },
      },

      // Tablets
      {
        name: 'iPad Pro 12.9" M2',
        description: 'The ultimate tablet with M2 chip and stunning display.',
        category: 'tablets',
        brand: 'Apple',
        price: 1199.99,
        discount_percentage: 0,
        stock_quantity: 40,
        specifications: {
          display: '12.9" Liquid Retina XDR',
          processor: 'Apple M2',
          storage: '512GB',
          ram: '8GB',
          battery: '10000mAh',
        },
      },
      {
        name: 'Samsung Galaxy Tab S9 Ultra',
        description: 'Premium Android tablet with S Pen and 120Hz display.',
        category: 'tablets',
        brand: 'Samsung',
        price: 1099.99,
        discount_percentage: 10,
        stock_quantity: 35,
        specifications: {
          display: '14.6" AMOLED 120Hz',
          processor: 'Snapdragon 8 Gen 2',
          storage: '256GB',
          ram: '12GB',
          battery: '11200mAh',
        },
      },

      // Gaming
      {
        name: 'PlayStation 5',
        description: 'Next-gen gaming with 4K support and ultra-fast SSD.',
        category: 'gaming',
        brand: 'Sony',
        price: 499.99,
        discount_percentage: 0,
        stock_quantity: 50,
        specifications: {
          processor: 'AMD Zen 2',
          storage: '825GB SSD',
          ram: '16GB GDDR6',
          resolution: '4K 120fps',
          connectivity: 'WiFi 6E, Gigabit Ethernet',
        },
      },
      {
        name: 'Xbox Series X',
        description: 'Most powerful console with Game Pass integration.',
        category: 'gaming',
        brand: 'Microsoft',
        price: 499.99,
        discount_percentage: 0,
        stock_quantity: 48,
        specifications: {
          processor: 'AMD Zen 2',
          storage: '1TB SSD',
          ram: '16GB GDDR6',
          resolution: '4K 120fps',
          connectivity: 'WiFi 6E, Gigabit Ethernet',
        },
      },

      // Smartwatches
      {
        name: 'Apple Watch Ultra',
        description: 'Rugged smartwatch for extreme sports and adventures.',
        category: 'smartwatches',
        brand: 'Apple',
        price: 799.99,
        discount_percentage: 0,
        stock_quantity: 55,
        specifications: {
          display: '1.92" Retina',
          processor: 'S8',
          battery: '36 hours',
          water_resistance: 'Submersible to 100m',
          materials: 'Titanium',
        },
      },
      {
        name: 'Samsung Galaxy Watch 6 Classic',
        description: 'Classic design with rotating bezel and comprehensive health tracking.',
        category: 'smartwatches',
        brand: 'Samsung',
        price: 399.99,
        discount_percentage: 15,
        stock_quantity: 65,
        specifications: {
          display: '1.3" AMOLED',
          processor: 'Exynos W920',
          battery: '3 days',
          water_resistance: '5ATM',
          materials: 'Stainless Steel',
        },
      },

      // Headphones
      {
        name: 'Sony WH-1000XM5',
        description: 'Industry-leading noise cancellation with premium sound quality.',
        category: 'headphones',
        brand: 'Sony',
        price: 399.99,
        discount_percentage: 10,
        stock_quantity: 70,
        specifications: {
          type: 'Over-ear',
          noise_cancellation: 'Active',
          battery: '30 hours',
          wireless: 'Bluetooth 5.3',
          codec: 'LDAC',
        },
      },
      {
        name: 'Apple AirPods Pro 2',
        description: 'Premium wireless earbuds with adaptive audio.',
        category: 'headphones',
        brand: 'Apple',
        price: 249.99,
        discount_percentage: 0,
        stock_quantity: 85,
        specifications: {
          type: 'True Wireless',
          noise_cancellation: 'Active',
          battery: '6 hours (30 with case)',
          wireless: 'Bluetooth 5.3',
          features: 'Adaptive Audio',
        },
      },
      {
        name: 'Bose QuietComfort 45',
        description: 'Comfortable over-ear headphones with excellent noise cancellation.',
        category: 'headphones',
        brand: 'Bose',
        price: 379.99,
        discount_percentage: 8,
        stock_quantity: 60,
        specifications: {
          type: 'Over-ear',
          noise_cancellation: 'Active',
          battery: '24 hours',
          wireless: 'Bluetooth 5.3',
          weight: '238g',
        },
      },

      // TVs
      {
        name: 'LG C4 OLED 55"',
        description: 'Premium OLED TV with AI upscaling and gaming features.',
        category: 'tvs',
        brand: 'LG',
        price: 1699.99,
        discount_percentage: 5,
        stock_quantity: 20,
        specifications: {
          display: '55" OLED',
          resolution: '4K 120Hz',
          hdr: 'Dolby Vision, HDR10',
          audio: 'Dolby Atmos',
          smart_tv: 'WebOS',
        },
      },
      {
        name: 'Samsung QN90C 65"',
        description: 'Quantum Dot LED with excellent brightness and color accuracy.',
        category: 'tvs',
        brand: 'Samsung',
        price: 1999.99,
        discount_percentage: 10,
        stock_quantity: 18,
        specifications: {
          display: '65" Quantum Dot',
          resolution: '4K 120Hz',
          hdr: 'Dolby Vision, HDR10+',
          audio: 'Q-Symphony',
          smart_tv: 'Tizen',
        },
      },

      // Speakers
      {
        name: 'HomePod mini',
        description: 'Compact smart speaker with great sound for the price.',
        category: 'speakers',
        brand: 'Apple',
        price: 99.99,
        discount_percentage: 0,
        stock_quantity: 100,
        specifications: {
          type: 'Smart Speaker',
          wireless: 'WiFi 6, Bluetooth',
          voice: 'Siri',
          audio: 'Full-range driver',
          color_options: '5',
        },
      },
      {
        name: 'Sonos Arc',
        description: 'Premium soundbar with Dolby Atmos support.',
        category: 'speakers',
        brand: 'Sonos',
        price: 799.99,
        discount_percentage: 0,
        stock_quantity: 30,
        specifications: {
          type: 'Soundbar',
          channels: '11',
          audio: 'Dolby Atmos, DTS:X',
          wireless: 'WiFi, Bluetooth',
          compatibility: 'Multi-room audio',
        },
      },

      // Accessories
      {
        name: 'Apple MagSafe Charger',
        description: 'Fast wireless charging with magnetic alignment.',
        category: 'accessories',
        brand: 'Apple',
        price: 39.99,
        discount_percentage: 0,
        stock_quantity: 200,
        specifications: {
          power: '25W',
          type: 'Magnetic Wireless',
          cable: '2m USB-C',
          compatibility: 'iPhone 12+',
        },
      },
      {
        name: 'Anker 140W GaN Charger',
        description: 'Multi-port charger for multiple devices simultaneously.',
        category: 'accessories',
        brand: 'Anker',
        price: 69.99,
        discount_percentage: 20,
        stock_quantity: 150,
        specifications: {
          power: '140W',
          ports: '3 USB-C, 1 USB-A',
          technology: 'GaN',
          weight: 'Compact',
        },
      },
    ];

    console.log('Inserting products...');
    const products = [];
    for (const productDef of productDefinitions) {
      const categoryId = categoryMap[productDef.category];
      if (!categoryId) {
        console.warn(`Category ${productDef.category} not found`);
        continue;
      }

      const { data: product, error: productError } = await supabase
        .from('products')
        .insert({
          ...productDef,
          category_id: categoryId,
          is_available: true,
          rating: Math.random() * 1.5 + 3.5, // Random rating between 3.5 and 5
          review_count: Math.floor(Math.random() * 200) + 10,
          discount_price: productDef.discount_percentage
            ? productDef.price * (1 - productDef.discount_percentage / 100)
            : undefined,
        })
        .select();

      if (productError) {
        console.error('Error inserting product:', productError);
        continue;
      }

      products.push(product[0]);
    }

    console.log(`Inserted ${products.length} products`);

    // Insert inventory records
    console.log('Creating inventory records...');
    for (const product of products) {
      await supabase.from('inventory').insert({
        product_id: product.id,
        quantity: product.stock_quantity,
        reserved_quantity: 0,
      });
    }

    console.log('Database seed completed successfully!');
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

seed();
