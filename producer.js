const { kafkaPrimary } = require('./client');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function init() {
  const producer = kafkaPrimary.producer();

  console.log('Connecting Producer to primary cluster...');
  await producer.connect();
  console.log("Producer connected Successfully!");

  rl.setPrompt('> ');
  rl.prompt();

  rl.on('line', async function(line) {
    const [riderName, location] = line.split(' ');
    await producer.send({
      topic: 'hotel-updates',
      messages: [ 
        {
          partition: location.toLowerCase() === "north" ? 0 : 1,
          key: 'location-update',
          value: JSON.stringify({ riderName, location }),
        },
      ],
    });
    console.log(`Message sent to primary cluster (9092): ${line}`);
  }).on('close', async () => {
    await producer.disconnect();
    process.exit(0);
  });
}

init().catch((err) => {
  console.error("Error in producer:", err);
  process.exit(1);
});