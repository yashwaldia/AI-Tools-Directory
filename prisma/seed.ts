import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create categories
  const chatCategory = await prisma.category.upsert({
    where: { slug: 'ai-chat' },
    update: {},
    create: {
      name: 'AI Chat & Assistants',
      slug: 'ai-chat',
      description: 'Conversational AI and chatbot platforms',
      icon: 'MessageSquare'
    }
  })

  const writingCategory = await prisma.category.upsert({
    where: { slug: 'ai-writing' },
    update: {},
    create: {
      name: 'AI Writing Tools',
      slug: 'ai-writing',
      description: 'AI-powered writing assistants and content generators',
      icon: 'PenTool'
    }
  })

  const imageCategory = await prisma.category.upsert({
    where: { slug: 'ai-image' },
    update: {},
    create: {
      name: 'AI Image Generation',
      slug: 'ai-image',
      description: 'AI tools for creating and editing images',
      icon: 'Image'
    }
  })

  console.log('✅ Categories created')

  // Create tools
  await prisma.tool.upsert({
    where: { slug: 'chatgpt' },
    update: {},
    create: {
      toolName: 'ChatGPT',
      slug: 'chatgpt',
      descriptionShort: 'Advanced AI chatbot by OpenAI for conversations, writing, and problem-solving',
      descriptionLong: 'ChatGPT is a state-of-the-art conversational AI that can assist with writing, coding, analysis, and creative tasks. Powered by GPT-4, it offers human-like responses and context awareness.',
      websiteUrl: 'https://chat.openai.com',
      logoUrl: '/images/chatgpt-logo.png',
      pricingModel: 'freemium',
      currentPriceUsd: 20.00,
      features: ['Natural conversations', 'Code generation', 'Image analysis', 'Web browsing'],
      overallRating: 4.7,
      totalReviews: 15420,
      categoryId: chatCategory.id,
      metaDescription: 'ChatGPT by OpenAI - Advanced AI assistant for conversations, writing, and problem-solving',
      status: 'active'
    }
  })

  await prisma.tool.upsert({
    where: { slug: 'claude' },
    update: {},
    create: {
      toolName: 'Claude',
      slug: 'claude',
      descriptionShort: 'Anthropic\'s AI assistant focused on safety and helpfulness',
      descriptionLong: 'Claude is an advanced AI assistant by Anthropic, designed with a focus on safety, accuracy, and helpfulness. Excels at complex reasoning and long-form content.',
      websiteUrl: 'https://claude.ai',
      logoUrl: '/images/claude-logo.png',
      pricingModel: 'freemium',
      currentPriceUsd: 20.00,
      features: ['Long context window', 'Document analysis', 'Safe responses', 'Coding assistance'],
      overallRating: 4.6,
      totalReviews: 8920,
      categoryId: chatCategory.id,
      metaDescription: 'Claude by Anthropic - Safe and helpful AI assistant for complex tasks',
      status: 'active'
    }
  })

  await prisma.tool.upsert({
    where: { slug: 'jasper' },
    update: {},
    create: {
      toolName: 'Jasper AI',
      slug: 'jasper',
      descriptionShort: 'AI writing assistant for marketing content and copywriting',
      descriptionLong: 'Jasper AI is a powerful writing tool designed for marketers and content creators. Generate blog posts, ads, social media content, and more.',
      websiteUrl: 'https://jasper.ai',
      logoUrl: '/images/jasper-logo.png',
      pricingModel: 'paid',
      currentPriceUsd: 49.00,
      features: ['Marketing templates', 'Brand voice', 'SEO optimization', 'Team collaboration'],
      overallRating: 4.5,
      totalReviews: 6340,
      categoryId: writingCategory.id,
      metaDescription: 'Jasper AI - Professional AI writing assistant for marketers and content creators',
      status: 'active'
    }
  })

  await prisma.tool.upsert({
    where: { slug: 'midjourney' },
    update: {},
    create: {
      toolName: 'Midjourney',
      slug: 'midjourney',
      descriptionShort: 'AI art generator creating stunning images from text prompts',
      descriptionLong: 'Midjourney is a powerful AI image generation tool that creates artistic, high-quality images from text descriptions. Perfect for creative professionals.',
      websiteUrl: 'https://midjourney.com',
      logoUrl: '/images/midjourney-logo.png',
      pricingModel: 'paid',
      currentPriceUsd: 10.00,
      features: ['High-quality images', 'Artistic styles', 'Fast generation', 'Commercial use'],
      overallRating: 4.8,
      totalReviews: 12500,
      categoryId: imageCategory.id,
      metaDescription: 'Midjourney - AI art generator for stunning, artistic images',
      status: 'active'
    }
  })

  console.log('✅ Tools created')
  console.log('🎉 Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
