import { MAX7219 } from './lib/max7219';
import {Wlan} from './lib/Wlan';
import {Modbus} from './modbus/Modbus';

const main = async () => {
  console.log('Start');
  const max = new MAX7219(1, 13, 4);
  max.setup();

  const wlan = new Wlan();
  max.text('Wlan...');
  await wlan.reset();
  await wlan.connect();

  const modbus = new Modbus();
  max.text('Modbus...');
  await modbus.connect();

  max.text('Poll...');
  const t1 = setInterval(async () => {
    // const soc = await modbus.readSoC()
    // console.log('soc:', soc)
    // max.text(`B: ${soc}`)

    const load = await modbus.readLoad();
    console.log('load', load);
    max.text(`L: ${load}W`);

    // kill
    // clearInterval(t1)
  }, 1000);

  // const t2 = setInterval(() => {
  //   // main loop
  // }, 1500);

  // setTimeout(async () => {
  //   modbus.destroy()
  //   await wlan.disconnect()
  //   clearInterval(t1)
  //   clearInterval(t2)
  //   max.text('clear')
  // }, 15000)
};

main();

export {};
