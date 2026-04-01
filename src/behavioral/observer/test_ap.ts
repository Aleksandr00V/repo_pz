class Channel {
    private user: { name: string, type: string }[] = [];

    subscribe(name: string, type: string) {
        this.user.push({name, type});
    }

    unsubscribe(name: string, type: string) {
        this.user = this.user.filter(u => u.name !== name);
    }

    notify(event: string): void {
        for (const u of this.user) {
            if (u.type === 'email') {
                console.log(`📧 ${u.name} отримав email: ${event}`);
            } else if (u.type === 'sms') {
                console.log(`📱 ${u.name} отримав SMS: ${event}`);
            }
        }
    }
}

    const channel = new Channel();

    channel.subscribe('Олег', 'email');
    channel.subscribe('Марія', 'sms');
    channel.subscribe('Іван', 'email');

    channel.notify('Нове відео вийшло!');

    console.log('--- Іван відписався ---');
    channel.unsubscribe('Іван', 'email');

    channel.notify('Ще одне відео!');

    
    
