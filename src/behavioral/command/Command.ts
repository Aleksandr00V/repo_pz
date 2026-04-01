// Команда — інтерфейс з двома методами
export interface Command {
    execute(): void; //виконання команди
    undo(): void; //відміна виконаної команди
    

}
