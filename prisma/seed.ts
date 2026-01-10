import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Clear existing data
  await prisma.review.deleteMany()
  await prisma.comparison.deleteMany()
  await prisma.tool.deleteMany()
  await prisma.category.deleteMany()

  console.log('✅ Cleared existing data')

  // CREATE CATEGORIES
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'AI Chat & Assistants',
        slug: 'ai-chat-assistants',
        description: 'Conversational AI and chatbot platforms',
        icon: '💬'
      }
    }),
    prisma.category.create({
      data: {
        name: 'AI Image Generation',
        slug: 'ai-image-generation',
        description: 'AI tools for creating and editing images',
        icon: '🎨'
      }
    }),
    prisma.category.create({
      data: {
        name: 'AI Writing Tools',
        slug: 'ai-writing-tools',
        description: 'AI-powered writing assistants and content generators',
        icon: '✍️'
      }
    }),
    prisma.category.create({
      data: {
        name: 'AI Video Tools',
        slug: 'ai-video-tools',
        description: 'AI tools for video creation and editing',
        icon: '🎬'
      }
    }),
    prisma.category.create({
      data: {
        name: 'AI Code Assistants',
        slug: 'ai-code-assistants',
        description: 'AI-powered coding tools and pair programmers',
        icon: '💻'
      }
    }),
    prisma.category.create({
      data: {
        name: 'AI Audio & Music',
        slug: 'ai-audio-music',
        description: 'AI tools for audio generation and music creation',
        icon: '🎵'
      }
    }),
    prisma.category.create({
      data: {
        name: 'AI Productivity',
        slug: 'ai-productivity',
        description: 'AI tools to boost productivity and workflow',
        icon: '⚡'
      }
    }),
    prisma.category.create({
      data: {
        name: 'AI Research',
        slug: 'ai-research',
        description: 'AI tools for research and data analysis',
        icon: '🧠'
      }
    })
  ])

  console.log('✅ Categories created:', categories.length)

  // CREATE TOOLS WITH WORKING LOGO URLs
  const tools = await Promise.all([
    // AI Chat & Assistants
    prisma.tool.create({
      data: {
        toolName: 'ChatGPT',
        slug: 'chatgpt',
        descriptionShort: 'Advanced AI chatbot by OpenAI for conversations, writing, and problem-solving',
        descriptionLong: 'ChatGPT is a powerful AI assistant that can help with writing, coding, analysis, and creative tasks. With GPT-4, it offers enhanced reasoning and multimodal capabilities.',
        websiteUrl: 'https://chat.openai.com',
        logoUrl: 'https://static.vecteezy.com/system/resources/previews/021/495/996/non_2x/chatgpt-openai-logo-icon-free-png.png',
        pricingModel: 'freemium',
        currentPriceUsd: 20.00,
        categoryId: categories[0].id,
        overallRating: 4.7,
        totalReviews: 1250,
        status: 'active',
        metaDescription: 'ChatGPT by OpenAI - Advanced AI chatbot for conversations and problem-solving',
        features: JSON.stringify(['Text generation', 'Code generation', 'Image understanding', 'Web browsing', 'GPT-4 access']),
        integrations: JSON.stringify(['API', 'Zapier', 'Make.com']),
      }
    }),
    prisma.tool.create({
      data: {
        toolName: 'Claude',
        slug: 'claude',
        descriptionShort: 'Anthropic\'s AI assistant focused on safety and helpfulness',
        descriptionLong: 'Claude is an AI assistant by Anthropic that excels at long-form content, coding, and detailed analysis with a focus on being helpful, harmless, and honest.',
        websiteUrl: 'https://claude.ai',
        logoUrl: 'https://mintlify.s3-us-west-1.amazonaws.com/anthropic/_generated/favicon/apple-touch-icon.png',
        pricingModel: 'freemium',
        currentPriceUsd: 20.00,
        categoryId: categories[0].id,
        overallRating: 4.6,
        totalReviews: 567,
        status: 'active',
        features: JSON.stringify(['Long context (200K tokens)', 'Document analysis', 'Coding', 'Research']),
      }
    }),
    prisma.tool.create({
      data: {
        toolName: 'Google Gemini',
        slug: 'google-gemini',
        descriptionShort: 'Google\'s multimodal AI model for text, code, and images',
        websiteUrl: 'https://gemini.google.com',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Google_Gemini_logo.svg/2560px-Google_Gemini_logo.svg.png',
        pricingModel: 'freemium',
        currentPriceUsd: 19.99,
        categoryId: categories[0].id,
        overallRating: 4.5,
        totalReviews: 423,
        status: 'active',
        features: JSON.stringify(['Multimodal input', 'Google integration', 'Real-time info']),
      }
    }),

    // AI Image Generation
    prisma.tool.create({
      data: {
        toolName: 'Midjourney',
        slug: 'midjourney',
        descriptionShort: 'AI art generator creating stunning images from text prompts',
        descriptionLong: 'Midjourney is an AI art platform that creates high-quality images from text descriptions. Known for its artistic style and detail.',
        websiteUrl: 'https://midjourney.com',
        logoUrl: 'https://seeklogo.com/images/M/midjourney-logo-80AA55D9B2-seeklogo.com.png',
        pricingModel: 'paid',
        currentPriceUsd: 10.00,
        categoryId: categories[1].id,
        overallRating: 4.8,
        totalReviews: 890,
        status: 'active',
        features: JSON.stringify(['Text-to-image', 'High resolution', 'Art styles', 'Upscaling', 'Discord integration']),
      }
    }),
    prisma.tool.create({
      data: {
        toolName: 'DALL-E 3',
        slug: 'dall-e-3',
        descriptionShort: 'OpenAI\'s powerful text-to-image AI model',
        websiteUrl: 'https://openai.com/dall-e-3',
        logoUrl: 'https://static.vecteezy.com/system/resources/previews/024/395/698/non_2x/openai-logo-icon-png.png',
        pricingModel: 'paid',
        currentPriceUsd: 0.04,
        categoryId: categories[1].id,
        overallRating: 4.6,
        totalReviews: 678,
        status: 'active',
        features: JSON.stringify(['Photorealistic', 'Text in images', 'ChatGPT integration']),
      }
    }),

    // AI Writing Tools
    prisma.tool.create({
      data: {
        toolName: 'Jasper AI',
        slug: 'jasper-ai',
        descriptionShort: 'AI writing assistant for marketing content and copywriting',
        descriptionLong: 'Jasper AI helps marketers and content creators generate high-quality content faster with AI-powered writing templates.',
        websiteUrl: 'https://jasper.ai',
        logoUrl: 'https://asset.brandfetch.io/idAnDTFapY/id-Xyzdwst.png',
        pricingModel: 'paid',
        currentPriceUsd: 49.00,
        categoryId: categories[2].id,
        overallRating: 4.5,
        totalReviews: 432,
        status: 'active',
        features: JSON.stringify(['Content generation', 'SEO optimization', 'Templates', 'Brand voice', 'Team collaboration']),
      }
    }),
    prisma.tool.create({
      data: {
        toolName: 'Copy.ai',
        slug: 'copy-ai',
        descriptionShort: 'AI-powered copywriting tool for marketing and sales',
        websiteUrl: 'https://copy.ai',
        logoUrl: 'https://asset.brandfetch.io/idFdo8ulhr/idn_N0V5ZB.png',
        pricingModel: 'freemium',
        currentPriceUsd: 36.00,
        categoryId: categories[2].id,
        overallRating: 4.4,
        totalReviews: 321,
        status: 'active',
        features: JSON.stringify(['Marketing copy', 'Social media posts', 'Email templates']),
      }
    }),

    // AI Video Tools
    prisma.tool.create({
      data: {
        toolName: 'Runway',
        slug: 'runway',
        descriptionShort: 'AI-powered video editing and generation platform',
        websiteUrl: 'https://runwayml.com',
        logoUrl: 'https://asset.brandfetch.io/idL57eOt6K/idZq-JQVS8.png',
        pricingModel: 'freemium',
        currentPriceUsd: 12.00,
        categoryId: categories[3].id,
        overallRating: 4.7,
        totalReviews: 234,
        status: 'active',
        features: JSON.stringify(['Text-to-video', 'Video editing', 'Motion tracking']),
      }
    }),

    // AI Code Assistants
    prisma.tool.create({
      data: {
        toolName: 'GitHub Copilot',
        slug: 'github-copilot',
        descriptionShort: 'AI pair programmer that helps you write code faster',
        websiteUrl: 'https://github.com/features/copilot',
        logoUrl: 'https://github.githubassets.com/assets/GitHub-Mark-ea2971cee799.png',
        pricingModel: 'paid',
        currentPriceUsd: 10.00,
        categoryId: categories[4].id,
        overallRating: 4.6,
        totalReviews: 1100,
        status: 'active',
        features: JSON.stringify(['Code completion', 'Multi-language', 'IDE integration']),
      }
    })
  ])

  console.log('✅ Tools created:', tools.length)

  // CREATE SAMPLE REVIEWS
  const reviews = await Promise.all([
    prisma.review.create({
      data: {
        toolId: tools[0].id,
        rating: 5.0,
        reviewText: 'ChatGPT has completely transformed how I work. The GPT-4 model is incredibly helpful for coding and content creation.',
        authorName: 'John Doe',
        authorEmail: 'john@example.com',
        status: 'approved',
        prosMentioned: JSON.stringify(['Powerful', 'Versatile', 'Easy to use']),
        consMentioned: JSON.stringify(['Can be slow sometimes', 'Requires subscription for best features']),
      }
    }),
    prisma.review.create({
      data: {
        toolId: tools[3].id,
        rating: 4.5,
        reviewText: 'Amazing art quality! The Discord interface takes some getting used to, but the results are worth it.',
        authorName: 'Jane Smith',
        status: 'approved',
        prosMentioned: JSON.stringify(['Beautiful output', 'Artistic styles', 'Active community']),
        consMentioned: JSON.stringify(['Discord-only', 'Pricing could be better']),
      }
    })
  ])

  console.log('✅ Reviews created:', reviews.length)
  console.log('🎉 Database seeded successfully!')
  console.log('\nCreated:')
  console.log(`  📁 ${categories.length} categories`)
  console.log(`  🔧 ${tools.length} tools`)
  console.log(`  ⭐ ${reviews.length} reviews`)
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
