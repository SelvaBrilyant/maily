import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🧹 Flushing database, leaving only super admin accounts...');

  // 1. Delete dependent child records
  await prisma.emailEvent.deleteMany({});
  await prisma.campaignMetric.deleteMany({});
  await prisma.campaign.deleteMany({});
  await prisma.contact.deleteMany({});
  await prisma.contactList.deleteMany({});
  await prisma.template.deleteMany({});
  await prisma.apiKey.deleteMany({});
  await prisma.webhook.deleteMany({});
  await prisma.member.deleteMany({});
  
  // 2. Delete parent tenants
  await prisma.tenant.deleteMany({});

  // 3. Delete non-super-admin users
  await prisma.user.deleteMany({
    where: {
      isSuperAdmin: false,
    },
  });

  // 4. Ensure at least one Super Admin exists
  const superAdmins = await prisma.user.findMany({
    where: {
      isSuperAdmin: true,
    },
  });

  if (superAdmins.length === 0) {
    console.log('No super admin found. Creating default admin account...');
    const hashedPassword = await bcrypt.hash('admin123', 12);
    await prisma.user.create({
      data: {
        name: 'Super Admin',
        email: 'admin@mailwave.app',
        password: hashedPassword,
        isSuperAdmin: true,
      },
    });
    console.log('👉 Created Super Admin: admin@mailwave.app / admin123');
  } else {
    console.log(`Kept ${superAdmins.length} Super Admin account(s):`);
    superAdmins.forEach((admin) => {
      console.log(` - ${admin.email}`);
    });
  }

  console.log('✅ Database flush complete!');
}

main()
  .catch((e) => {
    console.error('❌ Error flushing database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
