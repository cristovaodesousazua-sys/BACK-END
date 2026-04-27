import prisma from './prisma.js';

async function test() {
  const classes = await prisma.class.findMany();
  console.log(classes);
}

test();