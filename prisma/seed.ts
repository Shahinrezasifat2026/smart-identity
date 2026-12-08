import { PrismaClient, ContactType, AchievementCategory, ThemeMode } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const username = process.env.ADMIN_SEED_USERNAME || 'admin';
  const rawPassword = process.env.ADMIN_SEED_PASSWORD || 'ChangeMe@2026!';
  const passwordHash = await bcrypt.hash(rawPassword, 12);

  const admin = await prisma.admin.upsert({
    where: { username },
    update: {},
    create: {
      username,
      passwordHash,
      displayName: 'Primary Administrator',
    },
  });

  // Remove initial placeholder profile if still present
  await prisma.profile.deleteMany({
    where: { slug: 'tanvir-bakshi', adminId: admin.id },
  });

  const existingProfile = await prisma.profile.findFirst({
    where: { slug: 'khalid-saifullah-bakshi', adminId: admin.id },
  });

  if (!existingProfile) {
    const profile = await prisma.profile.create({
      data: {
        adminId: admin.id,
        slug: 'khalid-saifullah-bakshi',
        fullName: 'Khalid Saifullah Bakshi',
        professionalTitle: 'Media Personality, TV Presenter & Producer',
        designation: 'Host — Jibon Bidhan (Channel 24) & Director — Islamic Icon',
        organization: 'Channel 24 · Islamic Icon',
        shortIntro:
          'Bangladeshi media personality, television presenter, Islamic program director, and corporate training consultant.',
        isVerified: true,
        isPublished: true,
        isDefault: true,
        location: 'Dhaka, Bangladesh',
        biography: {
          create: {
            fullName: 'Khalid Saifullah Bakshi (খালিদ সাইফুল্লাহ বখশী)',
            nickname: 'খালিদ সাইফুল্লাহ বখশী',
            professionalTitle: 'Media Personality, TV Presenter & Producer',
            shortBio:
              'Renowned Bangladeshi media personality, television host on Channel 24, director of Islamic Icon, and corporate training consultant.',
            detailedBio:
              'Khalid Saifullah Bakshi (খালিদ সাইফুল্লাহ বখশী) is a prominent Bangladeshi media personality, television presenter, program producer, and organizer.\n\nHe regularly hosts television programs including "Jibon Bidhan" on Channel 24, serves as Director of the mega Islamic knowledge reality show "Islamic Icon", and has served as a Training Consultant in the corporate sector.',
            currentAddress: 'Dhaka, Bangladesh',
            nationality: 'Bangladeshi',
            languages: JSON.stringify(['Bangla', 'English', 'Arabic']),
            profession: 'Media Personality & TV Presenter',
            organization: 'Channel 24 / Islamic Icon',
            designation: 'TV Host & Program Director',
            interests: JSON.stringify([
              'Broadcast Media',
              'Television Hosting',
              'Program Direction',
              'Public Speaking',
              'Corporate Training',
            ]),
          },
        },
        contactMethods: {
          create: [
            {
              type: ContactType.MESSENGER,
              title: 'Facebook Messenger',
              value: 'khalidsaifullah.bakshi',
              icon: 'message-circle',
              isVisible: true,
              sortOrder: 0,
            },
            {
              type: ContactType.MAPS,
              title: 'Location',
              value: 'Dhaka, Bangladesh',
              icon: 'map-pin',
              isVisible: true,
              sortOrder: 1,
            },
          ],
        },
        socialLinks: {
          create: [
            {
              platform: 'Facebook',
              url: 'https://www.facebook.com/khalidsaifullah.bakshi',
              icon: 'facebook',
              isVisible: true,
              sortOrder: 0,
            },
            {
              platform: 'YouTube',
              url: 'https://www.youtube.com/results?search_query=Khalid+Saifullah+Bakshi',
              icon: 'youtube',
              isVisible: true,
              sortOrder: 1,
            },
          ],
        },
        customLinks: {
          create: [
            {
              title: 'Facebook Official Profile',
              subtitle: 'Connect and follow updates on Facebook',
              url: 'https://www.facebook.com/khalidsaifullah.bakshi',
              icon: 'external-link',
              isVisible: true,
              sortOrder: 0,
            },
          ],
        },
        experiences: {
          create: [
            {
              company: 'Channel 24',
              role: 'Television Presenter — "Jibon Bidhan"',
              location: 'Dhaka, Bangladesh',
              startDate: 'Present',
              isCurrent: true,
              description:
                'Hosting television discussions and life-oriented broadcasts featuring prominent scholars and thinkers.',
              isVisible: true,
              sortOrder: 0,
            },
            {
              company: 'Islamic Icon',
              role: 'Director',
              location: 'Dhaka, Bangladesh',
              startDate: '2020',
              isCurrent: true,
              description:
                'Directing Bangladesh’s flagship Islamic knowledge-based mega reality show and media productions.',
              isVisible: true,
              sortOrder: 1,
            },
            {
              company: 'Rupali Life Insurance Co. Ltd.',
              role: 'Training Consultant (Training & Technical Dept.)',
              location: 'Dhaka, Bangladesh',
              startDate: '2018',
              isCurrent: false,
              description:
                'Conducted professional development, communication, and technical training programs.',
              isVisible: true,
              sortOrder: 2,
            },
          ],
        },
        achievements: {
          create: [
            {
              category: AchievementCategory.PROJECT,
              title: 'Islamic Icon — Mega Reality Show',
              issuer: 'Islamic Icon Media',
              description: 'Director of Bangladesh’s first Islamic knowledge-based mega reality show.',
              isVisible: true,
              sortOrder: 0,
            },
            {
              category: AchievementCategory.PROJECT,
              title: 'Jibon Bidhan — Channel 24',
              issuer: 'Channel 24',
              description: 'Regular television host and moderator.',
              isVisible: true,
              sortOrder: 1,
            },
          ],
        },
        skills: {
          create: [
            { name: 'Television Hosting', category: 'Media', proficiency: 98, isVisible: true, sortOrder: 0 },
            { name: 'Program Direction', category: 'Production', proficiency: 95, isVisible: true, sortOrder: 1 },
            { name: 'Public Speaking', category: 'Communication', proficiency: 96, isVisible: true, sortOrder: 2 },
            { name: 'Corporate Training', category: 'Consulting', proficiency: 92, isVisible: true, sortOrder: 3 },
          ],
        },
        qrConfiguration: {
          create: {
            foregroundColor: '#09090B',
            backgroundColor: '#FFFFFF',
            errorCorrection: 'H',
            margin: 2,
            includeLogo: false,
          },
        },
        themeSetting: {
          create: {
            mode: ThemeMode.LIGHT,
            accentColor: '#18181B',
            backgroundColor: '#FAFAFA',
            typography: 'editorial',
            layoutVariant: 'asymmetric',
            buttonStyle: 'sharp',
          },
        },
        seoSetting: {
          create: {
            metaTitle: 'Khalid Saifullah Bakshi — Media Personality & TV Presenter',
            metaDescription:
              'Official digital identity, biography, media portfolio, and contact links of Khalid Saifullah Bakshi (খালিদ সাইফুল্লাহ বখশী).',
            allowIndexing: true,
          },
        },
      },
    });

    await prisma.siteSetting.upsert({
      where: { id: 'default' },
      update: { defaultProfileSlug: profile.slug },
      create: {
        id: 'default',
        siteName: 'SMART IDENTITY',
        defaultProfileSlug: profile.slug,
        analyticsEnabled: true,
      },
    });
  }

  console.log(`Seed completed. Admin username: ${admin.username}`);
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
