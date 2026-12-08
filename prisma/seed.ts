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

  const existingProfile = await prisma.profile.findFirst({
    where: { adminId: admin.id },
  });

  if (!existingProfile) {
    const profile = await prisma.profile.create({
      data: {
        adminId: admin.id,
        slug: 'tanvir-bakshi',
        fullName: 'Tanvir Bakshi',
        professionalTitle: 'Senior Educator & Academic Strategist',
        designation: 'Principal Lecturer & Curriculum Lead',
        organization: 'Apex Academic Institute',
        shortIntro:
          'Dedicated to modern pedagogy, structured mentorship, and building analytical thinkers across Bangladesh and beyond.',
        isVerified: true,
        isPublished: true,
        isDefault: true,
        primaryPhone: '+8801700000000',
        primaryEmail: 'contact@tanvirbakshi.example',
        websiteUrl: 'https://tanvirbakshi.example',
        location: 'Dhaka, Bangladesh',
        biography: {
          create: {
            fullName: 'Tanvir Bakshi',
            nickname: 'Bakshi Sir',
            professionalTitle: 'Senior Educator & Academic Strategist',
            shortBio:
              'Over 12 years of experience mentoring students, designing structured curricula, and leading academic excellence programs.',
            detailedBio:
              'With a career spanning more than a decade in higher secondary and university-preparatory education, Tanvir Bakshi specializes in clarity-driven instruction and outcome-oriented academic coaching.\n\nHis work bridges traditional foundational rigor with contemporary digital learning tools, helping thousands of students achieve top national placements.',
            currentAddress: 'Dhanmondi, Dhaka 1209, Bangladesh',
            permanentAddress: 'Chattogram, Bangladesh',
            nationality: 'Bangladeshi',
            languages: JSON.stringify(['Bangla', 'English']),
            educationSummary: 'M.Sc. in Applied Mathematics & Education Leadership',
            profession: 'Educator & Academic Consultant',
            organization: 'Apex Academic Institute',
            designation: 'Principal Lecturer',
            interests: JSON.stringify(['Curriculum Design', 'Educational Technology', 'Classical Literature', 'Public Speaking']),
          },
        },
        contactMethods: {
          create: [
            {
              type: ContactType.PHONE,
              title: 'Direct Call',
              value: '+8801700000000',
              icon: 'phone',
              isVisible: true,
              sortOrder: 0,
            },
            {
              type: ContactType.WHATSAPP,
              title: 'WhatsApp',
              value: '+8801700000000',
              icon: 'message-circle',
              isVisible: true,
              sortOrder: 1,
            },
            {
              type: ContactType.EMAIL,
              title: 'Official Email',
              value: 'contact@tanvirbakshi.example',
              icon: 'mail',
              isVisible: true,
              sortOrder: 2,
            },
            {
              type: ContactType.SMS,
              title: 'Send SMS',
              value: '+8801700000000',
              icon: 'message-square',
              isVisible: true,
              sortOrder: 3,
            },
            {
              type: ContactType.TELEGRAM,
              title: 'Telegram',
              value: 'tanvirbakshi',
              icon: 'send',
              isVisible: true,
              sortOrder: 4,
            },
            {
              type: ContactType.MAPS,
              title: 'Office Location',
              value: 'Dhanmondi, Dhaka, Bangladesh',
              icon: 'map-pin',
              isVisible: true,
              sortOrder: 5,
            },
          ],
        },
        socialLinks: {
          create: [
            {
              platform: 'Facebook',
              url: 'https://facebook.com',
              icon: 'facebook',
              isVisible: true,
              sortOrder: 0,
            },
            {
              platform: 'LinkedIn',
              url: 'https://linkedin.com',
              icon: 'linkedin',
              isVisible: true,
              sortOrder: 1,
            },
            {
              platform: 'YouTube',
              url: 'https://youtube.com',
              icon: 'youtube',
              isVisible: true,
              sortOrder: 2,
            },
            {
              platform: 'X',
              url: 'https://x.com',
              icon: 'twitter',
              isVisible: true,
              sortOrder: 3,
            },
          ],
        },
        customLinks: {
          create: [
            {
              title: 'Academic Portal & Lecture Notes',
              subtitle: 'Access structured study guides and schedules',
              url: 'https://tanvirbakshi.example/portal',
              icon: 'book-open',
              isVisible: true,
              sortOrder: 0,
            },
            {
              title: 'Published Research & Articles',
              subtitle: 'Essays on mathematics pedagogy and assessment',
              url: 'https://tanvirbakshi.example/articles',
              icon: 'file-text',
              isVisible: true,
              sortOrder: 1,
            },
          ],
        },
        experiences: {
          create: [
            {
              company: 'Apex Academic Institute',
              role: 'Principal Lecturer & Curriculum Lead',
              location: 'Dhaka, Bangladesh',
              startDate: '2019',
              isCurrent: true,
              description:
                'Directing academic strategy, faculty mentorship, and structured assessment frameworks for over 1,500 students annually.',
              isVisible: true,
              sortOrder: 0,
            },
            {
              company: 'National Science & Math Academy',
              role: 'Senior Faculty Member',
              location: 'Dhaka, Bangladesh',
              startDate: '2014',
              endDate: '2019',
              isCurrent: false,
              description:
                'Led foundational mathematics instruction and olympiad preparation cohorts.',
              isVisible: true,
              sortOrder: 1,
            },
          ],
        },
        educations: {
          create: [
            {
              institution: 'University of Dhaka',
              degree: 'Master of Science (M.Sc.)',
              fieldOfStudy: 'Applied Mathematics',
              startYear: '2012',
              endYear: '2013',
              isVisible: true,
              sortOrder: 0,
            },
            {
              institution: 'University of Dhaka',
              degree: 'Bachelor of Science (B.Sc. Honours)',
              fieldOfStudy: 'Mathematics',
              startYear: '2008',
              endYear: '2012',
              isVisible: true,
              sortOrder: 1,
            },
          ],
        },
        achievements: {
          create: [
            {
              category: AchievementCategory.AWARD,
              title: 'Excellence in Academic Mentorship Award',
              issuer: 'Bangladesh Educators Forum',
              year: '2023',
              description: 'Recognized for sustained impact in higher-secondary STEM mentorship.',
              isVisible: true,
              sortOrder: 0,
            },
            {
              category: AchievementCategory.CERTIFICATION,
              title: 'Certified Instructional Designer',
              issuer: 'International Pedagogy Board',
              year: '2021',
              isVisible: true,
              sortOrder: 1,
            },
          ],
        },
        skills: {
          create: [
            { name: 'Curriculum Architecture', category: 'Pedagogy', proficiency: 95, isVisible: true, sortOrder: 0 },
            { name: 'Academic Mentorship', category: 'Leadership', proficiency: 98, isVisible: true, sortOrder: 1 },
            { name: 'Applied Mathematics', category: 'Subject Matter', proficiency: 96, isVisible: true, sortOrder: 2 },
            { name: 'Educational Assessment', category: 'Strategy', proficiency: 92, isVisible: true, sortOrder: 3 },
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
            metaTitle: 'Tanvir Bakshi — Senior Educator & Academic Strategist',
            metaDescription:
              'Official digital profile, contact details, biography, and academic portfolio of Tanvir Bakshi.',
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
