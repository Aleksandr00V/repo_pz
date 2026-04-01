class  EmailNotoficationAntiPattern {
    send(messange: string): void {
        console.log(`📧 Відправлено email: ${messange}`);
    }
}

class SMSNotificationAntiPattern {
    send(messange: string): void {
        console.log(`📱 Відправлено SMS: ${messange}`);
    }
}

function notify(type: string, messange: string): void {
    if (type === 'email') {
        const email = new EmailNotoficationAntiPattern();
        email.send(messange);
    } else if (type === 'sms') {
        const sms = new SMSNotificationAntiPattern();
        sms.send(messange);
    }
}

notify('email', 'Нове відео вийшло!');
notify('sms', 'Нове відео вийшло!');