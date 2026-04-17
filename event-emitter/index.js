// const EventEmitter = require("events");
// const chatEvents = new EventEmitter();

// chatEvents.on('newMessage', (user, message) => {
//     console.log(`New Notification from ${user} - ${message}`);
// });

// chatEvents.emit('newMessage', 'Narasimhan', 'Hi How are you');
// chatEvents.emit('newMessage', 'Someone', 'I completed the assignment');

const EventEmitter = require("events");
const paymentEvent = new EventEmitter();

paymentEvent.once('processPayment', (amount) => {
    console.log(`Payment of ${amount} Processed successfully`);
});

console.log("User clicked pay button");
paymentEvent.emit('processPayment', 499);

console.log("User clicked pay button again");
paymentEvent.emit('processPayment', 499);