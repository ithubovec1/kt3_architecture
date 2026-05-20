class Workable {
  work() {
    throw new Error('Не реализован');
  }
}

class MeetingAttendable {
  attendMeeting() {
    throw new Error('Не реализован');
  }
}

class Breakable {
  takeBreak() {
    throw new Error('Не реализован');
  }
}

const WorkableMixin = (base) => class extends base {
  work() { console.log('Работаю'); }
};
const MeetingAttendableMixin = (base) => class extends base {
  attendMeeting() { console.log('Участвую в митинге'); }
};
const BreakableMixin = (base) => class extends base {
  takeBreak() { console.log('Отдыхаю'); }
};

class BaseEmployee {}
class Developer extends BreakableMixin(MeetingAttendableMixin(WorkableMixin(BaseEmployee))) {}
class RobotWorker extends WorkableMixin(BaseEmployee) {}

const dev = new Developer();
dev.work();        
dev.attendMeeting();
dev.takeBreak();    

const robot = new RobotWorker();
robot.work(); 