const { kafkaSecondary } = require("./client");
const group = process.argv[2] || 'test-group';

async function init() {
  const consumer = kafkaSecondary.consumer({ groupId: group });

  await consumer.connect();
  console.log("Consumer connected to secondary cluster (9093)");
  
  await consumer.subscribe({ topic: 'hotel-updates', fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      console.log(`\n${group}: [${topic}]: PART:${partition}:`);
      console.log(`Message from secondary cluster (9093): ${message.value.toString()}`);
    },
  });
}

init().catch((err) => {
  console.error("Error in consumer:", err);
  process.exit(1);
});