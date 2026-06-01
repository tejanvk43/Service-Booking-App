import { PrismaClient, Role } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ─── Admin User ──────────────────────────────────────
  const admin = await prisma.user.upsert({
    where: { email: 'admin@byteshop.com' },
    update: {},
    create: {
      email: 'admin@byteshop.com',
      name: 'ByteShop Admin',
      role: Role.ADMIN,
    },
  });
  console.log(`✅ Admin user: ${admin.email}`);

  // ─── Categories ──────────────────────────────────────
  const categoryData = [
    { name: 'Laptops', icon: '💻' },
    { name: 'Desktops', icon: '🖥️' },
    { name: 'Components', icon: '🔧' },
    { name: 'Peripherals', icon: '🖱️' },
    { name: 'Networking', icon: '🌐' },
    { name: 'Storage', icon: '💾' },
    { name: 'Monitors', icon: '🖵' },
    { name: 'Accessories', icon: '🎧' },
  ];

  const categories: Record<string, string> = {};
  for (const cat of categoryData) {
    const created = await prisma.category.upsert({
      where: { name: cat.name },
      update: {},
      create: cat,
    });
    categories[cat.name] = created.id;
  }
  console.log(`✅ ${categoryData.length} categories seeded`);

  // ─── Services ────────────────────────────────────────
  const serviceData = [
    {
      name: 'Computer Repair',
      description: 'Expert diagnosis and repair for desktops and laptops. We fix hardware failures, software issues, and performance problems.',
      icon: '🔧',
      price: 499,
      duration: '1-3 hours',
    },
    {
      name: 'Virus & Malware Removal',
      description: 'Complete malware scan, removal, and system hardening. Includes security software setup and prevention tips.',
      icon: '🛡️',
      price: 299,
      duration: '1-2 hours',
    },
    {
      name: 'Data Recovery',
      description: 'Professional data recovery from damaged hard drives, SSDs, USB drives, and memory cards.',
      icon: '💾',
      price: 799,
      duration: '2-5 days',
    },
    {
      name: 'Custom PC Build',
      description: 'We build your dream PC with hand-picked components, cable management, and full stress testing.',
      icon: '🖥️',
      price: 1499,
      duration: '2-3 days',
    },
    {
      name: 'Network Setup',
      description: 'Home or office network installation. Includes router config, WiFi optimization, and security setup.',
      icon: '🌐',
      price: 599,
      duration: '2-4 hours',
    },
    {
      name: 'OS Installation & Setup',
      description: 'Fresh OS installation with all drivers, essential software, and personalized settings configured.',
      icon: '⚙️',
      price: 199,
      duration: '1-2 hours',
    },
  ];

  for (const svc of serviceData) {
    await prisma.service.create({ data: svc });
  }
  console.log(`✅ ${serviceData.length} services seeded`);

  // ─── Products ────────────────────────────────────────
  const productData = [
    {
      name: 'ASUS ROG Strix G16',
      description: 'High-performance gaming laptop with Intel i7-13650HX, RTX 4060, 16GB DDR5 RAM, 512GB NVMe SSD, 16" QHD 165Hz display.',
      price: 89999,
      imageUrl: 'https://placehold.co/400x300/1a1a2e/e94560?text=ROG+Strix+G16',
      categoryId: categories['Laptops'],
      featured: true,
      specs: {
        processor: 'Intel i7-13650HX',
        gpu: 'NVIDIA RTX 4060',
        ram: '16GB DDR5',
        storage: '512GB NVMe SSD',
        display: '16" QHD 165Hz',
      },
    },
    {
      name: 'Logitech MX Master 3S',
      description: 'Premium wireless mouse with 8K DPI sensor, quiet clicks, MagSpeed scroll wheel, USB-C charging, multi-device support.',
      price: 7999,
      imageUrl: 'https://placehold.co/400x300/16213e/0f3460?text=MX+Master+3S',
      categoryId: categories['Peripherals'],
      featured: true,
      specs: {
        sensor: '8K DPI Darkfield',
        battery: '70 days',
        connectivity: 'Bluetooth + USB receiver',
        weight: '141g',
      },
    },
    {
      name: 'Samsung 990 Pro 2TB',
      description: 'PCIe 4.0 NVMe M.2 SSD with 7,450 MB/s read speeds, hardware encryption, and Samsung Magician software.',
      price: 12499,
      imageUrl: 'https://placehold.co/400x300/0a1931/185adb?text=990+Pro+2TB',
      categoryId: categories['Storage'],
      featured: false,
      specs: {
        capacity: '2TB',
        interface: 'PCIe 4.0 NVMe',
        readSpeed: '7,450 MB/s',
        writeSpeed: '6,900 MB/s',
      },
    },
    {
      name: 'LG UltraGear 27GP850-B',
      description: '27" QHD Nano IPS gaming monitor with 165Hz refresh rate, 1ms response time, NVIDIA G-Sync, and HDR400.',
      price: 29999,
      imageUrl: 'https://placehold.co/400x300/1b262c/0f4c75?text=UltraGear+27',
      categoryId: categories['Monitors'],
      featured: true,
      specs: {
        size: '27"',
        resolution: 'QHD 2560x1440',
        refreshRate: '165Hz',
        panelType: 'Nano IPS',
        responseTime: '1ms',
      },
    },
    {
      name: 'AMD Ryzen 7 7800X3D',
      description: 'The ultimate gaming processor with 3D V-Cache technology. 8 cores, 16 threads, up to 5.0 GHz boost clock.',
      price: 27499,
      imageUrl: 'https://placehold.co/400x300/2d132c/c72c41?text=Ryzen+7800X3D',
      categoryId: categories['Components'],
      featured: true,
      specs: {
        cores: '8 Cores / 16 Threads',
        baseClock: '4.2 GHz',
        boostClock: '5.0 GHz',
        cache: '96MB (L2+L3)',
        tdp: '120W',
      },
    },
    {
      name: 'TP-Link Archer AX73',
      description: 'WiFi 6 dual-band router with 5400 Mbps speeds, 6 antennas, HomeShield security, and easy mesh support.',
      price: 6499,
      imageUrl: 'https://placehold.co/400x300/1a1a2e/533483?text=Archer+AX73',
      categoryId: categories['Networking'],
      featured: false,
      specs: {
        standard: 'WiFi 6 (802.11ax)',
        speed: '5400 Mbps',
        bands: 'Dual Band',
        ports: '1x Gigabit WAN + 4x Gigabit LAN',
      },
    },
  ];

  for (const prod of productData) {
    await prisma.product.create({ data: prod });
  }
  console.log(`✅ ${productData.length} products seeded`);

  // ─── Banners ─────────────────────────────────────────
  const bannerData = [
    {
      title: 'Expert Computer Repairs',
      subtitle: 'Fast, reliable service for all your tech needs',
      imageUrl: 'https://placehold.co/800x400/1a1a2e/e94560?text=Expert+Computer+Repairs',
      sortOrder: 1,
    },
    {
      title: 'Custom PC Builds',
      subtitle: 'Dream it. We build it. Starting at ₹14,999',
      imageUrl: 'https://placehold.co/800x400/16213e/0f3460?text=Custom+PC+Builds',
      sortOrder: 2,
    },
    {
      title: 'Gaming Gear Sale',
      subtitle: 'Up to 30% off on select peripherals and components',
      imageUrl: 'https://placehold.co/800x400/0a1931/185adb?text=Gaming+Gear+Sale',
      sortOrder: 3,
    },
  ];

  for (const banner of bannerData) {
    await prisma.banner.create({ data: banner });
  }
  console.log(`✅ ${bannerData.length} banners seeded`);

  console.log('🎉 Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
