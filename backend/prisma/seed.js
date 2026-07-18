const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');
  
  // 1. Create a dummy user
  const hashedPassword = await bcrypt.hash('password123', 10);
  
  const user = await prisma.user.upsert({
    where: { email: 'author@blogplatform.com' },
    update: {},
    create: {
      name: 'Featured Author',
      email: 'author@blogplatform.com',
      password: hashedPassword,
      role: 'admin',
      bio: 'Writing about technology, lifestyle, and everything in between.',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    },
  });

  console.log(`User created/found with id: ${user.id}`);

  // 2. Create some featured blog posts
  const posts = [
    {
      title: 'The Future of Web Development in 2024',
      description: 'A deep dive into upcoming trends like React Server Components, AI-driven development, and the next generation of tooling.',
      content: 'Web development is evolving faster than ever. In this article, we will explore the major shifts happening in the ecosystem...\n\n### React Server Components\nRSCs are fundamentally changing how we think about rendering...\n\n### AI in Developer Tools\nCopilot and other AI assistants are becoming indispensable...',
      category: 'Technology',
      coverImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200',
      published: true,
      authorId: user.id,
    },
    {
      title: '10 Minimalist Desk Setups to Boost Productivity',
      description: 'Your environment shapes your work. Check out these clean, inspiring workspaces that help you focus and get things done.',
      content: 'A cluttered desk leads to a cluttered mind. Let\'s explore some of the best minimalist setups from around the web...\n\n1. **The Plant Lover**\nBringing nature indoors can significantly reduce stress...\n\n2. **The Ultra-Wide Warrior**\nOne massive screen to rule them all...',
      category: 'Lifestyle',
      coverImage: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=1200',
      published: true,
      authorId: user.id,
    },
    {
      title: 'Understanding PostgreSQL Performance',
      description: 'Tips and tricks for optimizing your database queries and understanding how indexes work under the hood.',
      content: 'PostgreSQL is an incredibly powerful database, but without proper indexing, your queries might slow down as your data grows...\n\n### What is an Index?\nThink of an index like the table of contents in a book...\n\n### When to use EXPLAIN ANALYZE\nThis is your best friend when debugging slow queries...',
      category: 'Technology',
      coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1200',
      published: true,
      authorId: user.id,
    },
    {
      title: 'Mastering Tailwind CSS for Modern UIs',
      description: 'How utility-first CSS can speed up your workflow and help you build beautiful, responsive interfaces faster.',
      content: 'Tailwind CSS has taken the frontend world by storm. In this guide, we look at advanced techniques for building scalable UI components...\n\n### Customizing your theme\nDon\'t stick to the defaults. Here is how to extend the Tailwind config...',
      category: 'Design',
      coverImage: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=1200',
      published: true,
      authorId: user.id,
    }
  ];

  for (const p of posts) {
    const post = await prisma.post.create({
      data: p,
    });
    console.log(`Created post: ${post.title}`);
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
