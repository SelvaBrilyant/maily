import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create demo user
  await prisma.emailEvent.deleteMany({});
  await prisma.campaignMetric.deleteMany({});
  await prisma.campaign.deleteMany({});
  await prisma.contact.deleteMany({});
  await prisma.contactList.deleteMany({});
  await prisma.template.deleteMany({});
  await prisma.member.deleteMany({});
  await prisma.tenant.deleteMany({});
  await prisma.user.deleteMany({});

  const password = await bcrypt.hash('password123', 12);
  const user = await prisma.user.upsert({
    where: { email: 'demo@mailwave.app' },
    update: {
      password,
      isSuperAdmin: true,
    },
    create: {
      name: 'Demo User',
      email: 'demo@mailwave.app',
      password,
      isSuperAdmin: true,
    },
  });

  // Create demo tenant
  const tenant = await prisma.tenant.upsert({
    where: { slug: 'demo-workspace' },
    update: {},
    create: {
      name: 'Demo Workspace',
      slug: 'demo-workspace',
      plan: 'GROWTH',
    },
  });

  // Add user as owner
  await prisma.member.upsert({
    where: { tenantId_userId: { tenantId: tenant.id, userId: user.id } },
    update: {},
    create: {
      tenantId: tenant.id,
      userId: user.id,
      role: 'OWNER',
    },
  });

  // Create sample template
  const template = await prisma.template.create({
    data: {
      tenantId: tenant.id,
      name: 'Welcome Email',
      htmlContent: `<!DOCTYPE html>
<html>
<head><style>body{font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px}
.header{background:linear-gradient(135deg,#667eea 0%,#764ba2 100%);color:white;padding:30px;border-radius:8px 8px 0 0;text-align:center}
.content{background:#f9fafb;padding:30px;border:1px solid #e5e7eb}
.btn{display:inline-block;background:#667eea;color:white;padding:12px 24px;text-decoration:none;border-radius:6px;margin:16px 0}
.footer{text-align:center;padding:20px;color:#6b7280;font-size:12px}</style></head>
<body>
<div class="header"><h1>Welcome to {{company_name}}! 🎉</h1></div>
<div class="content">
<p>Hi {{first_name}},</p>
<p>We're thrilled to have you on board. Here's what you can do next:</p>
<ul><li>Complete your profile</li><li>Explore our features</li><li>Join our community</li></ul>
<a href="{{cta_link}}" class="btn">Get Started</a>
</div>
<div class="footer"><p>© {{company_name}} | <a href="{{unsubscribe_link}}">Unsubscribe</a></p></div>
</body></html>`,
      jsonBlocks: { type: 'welcome', version: 1 },
    },
  });

  // Create sample contact list
  const list = await prisma.contactList.create({
    data: {
      tenantId: tenant.id,
      name: 'Newsletter Subscribers',
      description: 'Main newsletter subscriber list',
    },
  });

  // Create sample contacts
  const sampleContacts = [
    { email: 'alice@example.com', firstName: 'Alice', lastName: 'Johnson' },
    { email: 'bob@example.com', firstName: 'Bob', lastName: 'Smith' },
    { email: 'carol@example.com', firstName: 'Carol', lastName: 'Williams' },
    { email: 'dave@example.com', firstName: 'Dave', lastName: 'Brown' },
    { email: 'eve@example.com', firstName: 'Eve', lastName: 'Davis' },
  ];

  for (const contact of sampleContacts) {
    await prisma.contact.create({
      data: {
        ...contact,
        tenantId: tenant.id,
        listId: list.id,
        status: 'SUBSCRIBED',
        consentAt: new Date(),
      },
    });
  }

  // Create sample campaign
  const campaign = await prisma.campaign.create({
    data: {
      tenantId: tenant.id,
      name: 'Welcome Campaign',
      subject: 'Welcome to MailWave! 🌊',
      previewText: 'Get started with your email campaigns',
      fromName: 'MailWave Team',
      fromEmail: 'hello@mailwave.app',
      templateId: template.id,
      listId: list.id,
      type: 'PROMOTIONAL',
      status: 'SENT',
      sentAt: new Date(Date.now() - 86400000 * 3),
    },
  });

  // Create metrics for the campaign
  await prisma.campaignMetric.create({
    data: {
      campaignId: campaign.id,
      totalSent: 5,
      delivered: 4,
      bounced: 1,
      opened: 3,
      clicked: 2,
      unsubscribed: 0,
      complained: 0,
    },
  });

  // Create a draft campaign
  await prisma.campaign.create({
    data: {
      tenantId: tenant.id,
      name: 'Summer Sale Announcement',
      subject: '☀️ Summer Sale — Up to 50% off!',
      previewText: 'Limited time offer inside',
      fromName: 'MailWave Deals',
      fromEmail: 'deals@mailwave.app',
      templateId: template.id,
      listId: list.id,
      type: 'PROMOTIONAL',
      status: 'DRAFT',
    },
  });

  console.log('✅ Seed complete!');
  console.log('   📧 Login: demo@mailwave.app / password123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
