class Vehicle {
  move() {
    console.log('Транспортное средство перемещается');
  }
}

class Car extends Vehicle {
  move() {
    console.log('Машина едет');
  }
}

class ElectricVehicle {
  constructor(batteryLevel) {
    this.batteryLevel = batteryLevel;
  }
  charge() {
    console.log('Зарядка...');
    this.batteryLevel = 100;
  }
  move() {
    if (this.batteryLevel <= 0) {
      console.log('Нет заряда, нужна зарядка');
      this.charge();
    }
    console.log('Электромобиль движется');
  }
}

function startTrip(vehicle) {
  vehicle.move(); 
}

const bmw = new Car();
const tesla = new ElectricVehicle(0);

startTrip(bmw);  
startTrip(tesla);