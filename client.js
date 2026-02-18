const { Kafka } = require("kafkajs");

// Primary cluster (producer will use this)
exports.kafkaPrimary = new Kafka({
  clientId: 'my-app-producer',
  brokers: ['172.17.0.1:9092'],
});

// Secondary cluster (consumer will use this)
exports.kafkaSecondary = new Kafka({
  clientId: 'my-app-consumer',
  brokers: ['172.17.0.1:9093'],
});



