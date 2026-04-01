export class Settings {
    private static instance: Settings;

    language: string = 'uk';
    theme: string = 'light';

    private constructor() {}

    static getInstance(): Settings {
        if (!Settings.instance) {
            Settings.instance = new Settings();
        }
        return Settings.instance;
    }
}
