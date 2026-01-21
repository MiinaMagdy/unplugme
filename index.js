const notifier = require('node-notifier');
const si = require("systeminformation")

const interval_time = 5 * 60 * 1000;

const THRESHOLD_PERCENT = 95;

const percentageBasedUnplugMessages = {
    95: "🙂 Battery is almost full! You can unplug the charger now.",
    96: "😐 Battery is at 96%! Consider unplugging the charger.",
    97: "😤 Battery is at 97%! You should unplug the charger soon.",
    98: "😡 Battery is at 98%! Unplug the charger now!",
    99: "🤬 Battery is at 99%! Seriously, unplug the charger!",
    100: "🙄 Battery is full! Why is it still plugged in?",
};

async function checkBattery() {
    console.log("Checking battery status...");
    const batteryObj = await si.battery();
    // if battery is charging and has percent greater than threshold percent
    if (batteryObj.hasBattery && batteryObj.isCharging && batteryObj.percent >= THRESHOLD_PERCENT) {
        notifier.notify({
            title: 'UnplugMe',
            message: percentageBasedUnplugMessages[batteryObj.percent] || `Battery is at ${batteryObj.percent}%. You can unplug the charger now!`
        })
    }
}

setInterval(checkBattery, interval_time);
