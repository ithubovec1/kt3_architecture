class NotificationSender {
  send(message) {
    throw new Error('Метод send должен быть переопределен');
  }
}

class EmailSender extends NotificationSender {
  send(message) {
    console.log(`Отправка email: ${message}`);
  }
}

class SMSSender extends NotificationSender {
  send(message) {
    console.log(`Отправка SMS: ${message}`);
  }
}

class PushSender extends NotificationSender {
  send(message) {
    console.log(`Отправка Push-уведомления: ${message}`);
  }
}

function notify(sender, message) {
  sender.send(message);
}

notify(new EmailSender(), 'Привет по email');
notify(new SMSSender(), 'Привет по SMS');
notify(new PushSender(), 'Привет через Push');