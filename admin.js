const { kafkaPrimary } = require("./client");

async function init() {
  const admin = kafkaPrimary.admin();
  console.log("Admin connecting to primary cluster...");
  await admin.connect();
  console.log("Admin Connection Success...");

  console.log("Creating Topic [hotel-updates] on primary cluster");
  await admin.createTopics({
    topics: [
      {
        topic: "hotel-updates",
        numPartitions: 2,
      },
    ],
  });
  console.log("Topic Created Success [hotel-updates]");

  console.log("Disconnecting Admin..");
  await admin.disconnect();
}

init().catch(console.error);
