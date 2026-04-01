// виконавець
export class Receiver {
  action(): void {
    console.log('Receiver: виконую дію');
  }

  undoAction(): void {
    console.log('Receiver: скасовую дію');
  }
}
